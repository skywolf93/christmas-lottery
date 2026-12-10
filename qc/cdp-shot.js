/* CDP 真时钟 QC v2：连 headless Edge，驱动 iframe harness，按真实时间抓关键帧 */
const fs = require('fs');
const SHOTS = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\';
const PORT = process.env.QC_PORT || '9334';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  let targets = null;
  for (let i = 0; i < 40; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      if (Array.isArray(targets) && targets.length) break;
    } catch (e) { /* not up yet */ }
    await sleep(500);
  }
  if (!targets || !targets.length) { console.error('CDP_ERR no targets'); process.exit(1); }
  const page = targets.find((t) => t.type === 'page' && /auto\.html/.test(t.url || '')) || targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let mid = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  const send = (method, params) => new Promise((res) => { const id = ++mid; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
  const evalJs = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (r.exceptionDetails) console.error('EVAL_ERR', JSON.stringify(r.exceptionDetails).slice(0, 300));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  const shot = async (name) => {
    const r = await Promise.race([
      send('Page.captureScreenshot', { format: 'png' }),
      sleep(8000).then(() => null)
    ]);
    if (r && r.result && r.result.data) { fs.writeFileSync(SHOTS + name, Buffer.from(r.result.data, 'base64')); console.log('SHOT', name); }
    else console.error('SHOT_TIMEOUT', name);
  };

  await send('Runtime.enable');
  await send('Page.enable');

  // iframe 感知：harness 在父页，app 在 iframe 里
  const chips = await evalJs(`(() => {
    const f = document.getElementById('f');
    const d = f ? f.contentDocument : document;
    const inp = d.getElementById('input-name');
    ['Zac','Alice','Bob','Charlie','Diana','Evan'].forEach((n) => {
      inp.value = n;
      inp.dispatchEvent(new (f ? f.contentWindow : window).KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    });
    return d.querySelectorAll('.name-chip').length;
  })()`);
  console.log('CHIPS', chips);
  await sleep(1200); await shot('real-roster.png');          // ~t+1.2s：名单屏稳定态（点击发生在 ~1.8s）
  await sleep(3100); await shot('real-spin.png');            // ~t+4.3s：滚轮旋转中
  await sleep(3300); await shot('real-ceremony.png');        // ~t+7.6s：揭示仪式（爆开/名字 slam）
  await sleep(4900); await shot('real-final.png');           // ~t+12.5s：终态（获奖记录/树/里程碑后）
  const stats = await evalJs(`(() => {
    const f = document.getElementById('f');
    const d = f ? f.contentDocument : document;
    return JSON.stringify({
      pool: d.getElementById('stat-pool').textContent,
      drawn: d.getElementById('stat-drawn').textContent,
      total: d.getElementById('stat-total').textContent,
      label: d.getElementById('stage-label').textContent,
      winners: d.querySelectorAll('#winner-list li').length,
      tree: d.getElementById('tree-progress').textContent
    });
  })()`);
  console.log('STATS', stats);
  ws.close();
}
main().catch((e) => { console.error('CDP_ERR', e.message); process.exit(1); });