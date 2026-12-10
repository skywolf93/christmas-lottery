// 1.2.7 exe smoke: CDP connect, version check, 3-screen shots, console errors.
const http = require('http');
const fs = require('fs');
const path = require('path');
const OUT = String.raw`C:\Users\user\.openclaw\workspace\.scratch\qc_shots_20261210`;
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function tryConnect() {
  for (let i = 0; i < 25; i++) {
    const ok = await new Promise(res => {
      http.get('http://127.0.0.1:9223/json/list', r => {
        let d = ''; r.on('data', c => d += c);
        r.on('end', () => { try { res(JSON.parse(d).some(t => t.type === 'page')); } catch (e) { res(false); } });
      }).on('error', () => res(false));
    });
    if (ok) return true;
    await sleep(1000);
  }
  return false;
}

(async () => {
  if (!await tryConnect()) { console.log('CDP_FAIL'); process.exit(1); }
  const page = await new Promise(res => {
    http.get('http://127.0.0.1:9223/json/list', r => {
      let d = ''; r.on('data', c => d += c);
      r.on('end', () => res(JSON.parse(d).find(t => t.type === 'page')));
    });
  });
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map(); const msgs = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') msgs.push('EX:' + JSON.stringify(m.params.exceptionDetails).slice(0, 200));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') msgs.push('LOG_ERR:' + m.params.entry.text.slice(0, 200));
  };
  const send = (method, params) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  await new Promise(res => ws.onopen = res);
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  await sleep(4000); // splash + init

  const t = await send('Runtime.evaluate', { expression: 'document.title', returnByValue: true });
  console.log('TITLE', JSON.stringify(t.result.result.value));
  const ver = await send('Runtime.evaluate', { expression: `(()=>{const n=document.querySelector('.js-app-ver');return n?n.textContent:'NO_EL'})()`, returnByValue: true });
  console.log('APP_VER', JSON.stringify(ver.result.result.value));

  for (const s of ['home', 'setting', 'draw']) {
    await send('Runtime.evaluate', { expression: `(()=>{document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));const el=document.getElementById('screen-${s}');if(el)el.classList.add('active');return !!el})()`, returnByValue: true });
    await sleep(1200);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, `exe_127_${s}.png`), Buffer.from(shot.result.data, 'base64'));
    console.log('SHOT', `exe_127_${s}`);
  }
  console.log('CONSOLE', JSON.stringify(msgs));
  ws.close(); process.exit(0);
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
