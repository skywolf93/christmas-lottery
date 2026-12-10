/* One-shot QC capture: fresh headless Edge per state, exactly ONE captureScreenshot, then die.
   Workaround: this machine's CDP pipeline hangs after the first capture; one capture per
   browser instance is the verified-safe pattern. State predicates poll the app DOM
   (same-origin iframe) instead of blind timing.
   Usage: node oneshot.js <spin|ceremony|final> [port] */
const fs = require('fs');
const { spawn } = require('child_process');
const ROOT = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery';
const SHOTS = ROOT + '\\shots\\';
const phase = process.argv[2];
const port = process.argv[3] || '9335';
const url = 'http://127.0.0.1:8765/qc/auto.html?phase=' + phase;
const prof = ROOT + '\\tmp\\qcprof-' + phase;
const EDGE_CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.rmSync(prof, { recursive: true, force: true });

async function main() {
  if (!['spin', 'ceremony', 'final'].includes(phase)) { console.error('BAD_PHASE'); process.exit(2); }
  const edge = EDGE_CANDIDATES.find((p) => fs.existsSync(p));
  if (!edge) { console.error('NO_EDGE'); process.exit(2); }
  const t0 = Date.now();
  const child = spawn(edge, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1600,900',
    '--remote-debugging-port=' + port, '--user-data-dir=' + prof, url
  ], { detached: true, stdio: 'ignore' });
  child.unref();

  // wait for the harness page target
  let page = null;
  while (Date.now() - t0 < 20000) {
    try {
      const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 3000);
      let targets;
      try { targets = await (await fetch('http://127.0.0.1:' + port + '/json', { signal: ac.signal })).json(); }
      finally { clearTimeout(to); }
      page = Array.isArray(targets) && targets.find((t) => t.type === 'page' && /auto\.html/.test(t.url || ''));
      if (page) break;
    } catch (e) { /* not up yet */ }
    await sleep(400);
  }
  if (!page) { console.error('CDP_ERR no page target'); process.exit(1); }

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let mid = 0; const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  await Promise.race([
    new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; }),
    sleep(8000).then(() => { throw new Error('ws_open_timeout'); })
  ]);
  const send = (method, params) => Promise.race([
    new Promise((res) => { const id = ++mid; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); }),
    sleep(6000).then(() => null)
  ]);
  const evalJs = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (!r || !r.result || !r.result.result) return undefined;
    return r.result.result.value;
  };
  await send('Runtime.enable');
  await send('Page.enable');

  // state predicate per phase, polled every 300ms (max 30s)
  const PRED = {
    spin: `(() => { const f=document.getElementById('f'); if(!f||!f.contentDocument) return 'boot';
      const d=f.contentDocument; const b=d.getElementById('btn-draw');
      return b && b.textContent.indexOf('\u62bd\u5956\u4e2d')>=0 ? 'spinning' : 'wait'; })()`,
    ceremony: `(() => { const f=document.getElementById('f'); if(!f||!f.contentDocument) return 'boot';
      const cer=f.contentDocument.getElementById('ceremony');
      return cer && /\bon\b/.test(cer.className) ? 'on' : 'wait'; })()`,
    final: `(() => { const f=document.getElementById('f'); if(!f||!f.contentDocument) return 'boot';
      const d=f.contentDocument; const cer=d.getElementById('ceremony'); const wl=d.getElementById('winner-list'); const b=d.getElementById('btn-draw');
      const cerOff = !cer || !/\bon\b/.test(cer.className);
      return (cerOff && wl && wl.querySelectorAll('li').length>=1 && b && !b.disabled) ? 'done' : 'wait'; })()`
  };
  let state = 'boot', miss = 0;
  const tState = Date.now();
  while (Date.now() - tState < 30000) {
    let s;
    try { s = await evalJs(PRED[phase]); } catch (e) { s = undefined; }
    if (s === 'spinning' || s === 'on' || s === 'done') { state = s; break; }
    if (s === undefined) { miss++; if (miss >= 6) { state = 'stalled'; break; } } else { miss = 0; }
    await sleep(300);
  }
  console.log('STATE', phase, state, 'at', Date.now() - t0, 'ms');
  if (state === 'stalled') { console.error('CDP_STALLED renderer unresponsive during ' + phase); process.exit(3); }
  if (state !== 'spinning' && state !== 'on' && state !== 'done') { console.error('STATE_TIMEOUT'); process.exit(1); }

  // settle: mid-spin blur for spin; name-slam hold for ceremony; tree-ball anim for final
  await sleep(phase === 'spin' ? 1400 : phase === 'ceremony' ? 2600 : 1200);

  const r = await Promise.race([
    send('Page.captureScreenshot', { format: 'png' }),
    sleep(15000).then(() => null)
  ]);
  if (r && r.result && r.result.data) {
    fs.writeFileSync(SHOTS + 'oneshot-' + phase + '.png', Buffer.from(r.result.data, 'base64'));
    console.log('SHOT oneshot-' + phase + '.png', fs.statSync(SHOTS + 'oneshot-' + phase + '.png').size, 'bytes');
  } else { console.error('SHOT_TIMEOUT'); process.exit(1); }
  ws.close();
  process.exit(0);
}
main().catch((e) => { console.error('ERR', e.message); process.exit(1); });