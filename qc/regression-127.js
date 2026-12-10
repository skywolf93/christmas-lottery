// Regression 2026-12-10: reduced-motion 3-pass + smoke flow + console cleanliness.
const http = require('http');
const fs = require('fs');
const path = require('path');
const OUT = String.raw`C:\Users\user\.openclaw\workspace\.scratch\qc_shots_20261210`;
fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

function getTargets() {
  return new Promise((res, rej) => {
    http.get('http://127.0.0.1:9223/json/list', r => {
      let d = ''; r.on('data', c => d += c);
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}

async function main() {
  const targets = await getTargets();
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map(); const consoleMsgs = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.consoleAPICalled') consoleMsgs.push(m.params.type + ':' + (m.params.args || []).map(a => a.value != null ? a.value : '').join(' ').slice(0, 100));
    if (m.method === 'Runtime.exceptionThrown') consoleMsgs.push('EX:' + JSON.stringify(m.params.exceptionDetails).slice(0, 200));
  };
  const send = (method, params) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const evalJs = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) return { err: JSON.stringify(r.result.exceptionDetails).slice(0, 200) };
    return { v: r.result && r.result.result ? r.result.result.value : undefined };
  };
  await new Promise(res => ws.onopen = res);
  await send('Runtime.enable'); await send('Page.enable');
  await sleep(2500);

  const SEL = ['.tb-logo', '.home-fall'];
  const readAnim = `(()=>{const s=${JSON.stringify(SEL)};return s.map(x=>{const e=document.querySelector(x);return x+'='+(e?getComputedStyle(e).animationName:'NO_EL')}).join(' | ')})()`;
  const base = (await evalJs(readAnim)).v;
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await sleep(300);
  const red = (await evalJs(readAnim)).v;
  await send('Emulation.setEmulatedMedia', { features: [] });
  await sleep(300);
  const back = (await evalJs(readAnim)).v;
  console.log('RM_BASE', base);
  console.log('RM_REDUCE', red);
  console.log('RM_BACK', back);

  // smoke flow
  await evalJs(`document.getElementById('home-setting').click()`); await sleep(600);
  await evalJs(`document.getElementById('btn-bulk').click()`); await sleep(400);
  await evalJs(`(()=>{const t=document.getElementById('bulk-text');t.value='Ann\\nBo\\nCid';t.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('bulk-ok').click();return 1})()`);
  await sleep(500);
  console.log('ROSTER', JSON.stringify((await evalJs(`document.getElementById('roster-count').textContent`)).v));
  await evalJs(`document.getElementById('btn-start').click()`); await sleep(1200);
  // second RM 3-pass on draw screen (machine marquee rules)
  const readAnim2 = `(()=>{const e=document.querySelector('.machine-marquee');return '.machine-marquee='+(e?getComputedStyle(e).animationName:'NO_EL')})()`;
  const b2 = (await evalJs(readAnim2)).v;
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await sleep(300);
  const r2 = (await evalJs(readAnim2)).v;
  await send('Emulation.setEmulatedMedia', { features: [] });
  await sleep(300);
  const k2 = (await evalJs(readAnim2)).v;
  console.log('RM2_BASE', b2); console.log('RM2_REDUCE', r2); console.log('RM2_BACK', k2);
  await evalJs(`document.getElementById('btn-draw').click()`);
  const t0 = Date.now(); let lastPhase = '';
  while (Date.now() - t0 < 22000) {
    const ph = ((await evalJs(`(document.getElementById('ceremony')||{dataset:{}}).dataset.phase||''`)).v) || '';
    if (ph && ph !== lastPhase) { lastPhase = ph; console.log('PHASE', ph, '@', Date.now() - t0); if (ph === 'lift') { await sleep(2600); break; } }
    await sleep(100);
  }
  console.log('WINNER', JSON.stringify((await evalJs(`document.getElementById('cer-name').textContent`)).v));
  const r = await send('Page.captureScreenshot', { format: 'png' });
  if (r.result && r.result.data) { fs.writeFileSync(path.join(OUT, 'regression_result.png'), Buffer.from(r.result.data, 'base64')); console.log('SHOT regression_result'); }
  console.log('CONSOLE', JSON.stringify(consoleMsgs.slice(0, 10)));
  ws.close(); process.exit(0);
}
main().catch(e => { console.log('ERR', e.message); process.exit(1); });
