// R10 QC fail-path: userData\lottery-state.json pre-made as DIRECTORY -> real write fails -> toast.
const http = require('http');
const fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let ok = false;
  for (let i = 0; i < 25; i++) {
    ok = await new Promise(res => {
      http.get('http://127.0.0.1:9223/json/list', r => {
        let d = ''; r.on('data', c => d += c);
        r.on('end', () => { try { res(JSON.parse(d).some(t => t.type === 'page')); } catch (e) { res(false); } });
      }).on('error', () => res(false));
    });
    if (ok) break;
    await sleep(1000);
  }
  if (!ok) { console.log('CDP_FAIL'); process.exit(1); }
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
  };
  const send = (method, params) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  await new Promise(res => ws.onopen = res);
  await send('Runtime.enable'); await send('Page.enable');
  await sleep(4000);
  const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result.result.value;
  await ev(`window.dispatchEvent(new Event('beforeunload')); 'ok'`);
  await sleep(800);
  console.log('TOAST', JSON.stringify(await ev(`(()=>{const t=document.querySelector('.toast');return {n:document.querySelectorAll('.toast').length,text:t?t.textContent:null}})()`)));
  const s = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(String.raw`C:\Users\user\.openclaw\workspace\.scratch\qc_shots_20261210\r10_toast_fail.png`, Buffer.from(s.result.data, 'base64'));
  console.log('CONSOLE', JSON.stringify(msgs));
  ws.close(); process.exit(0);
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
