// v119-test.js — v1.1.9 QC: 8-frame gallop + bob/breath/trail/fade-pitch.
// Self-contained CDP (global WebSocket). Launches dist exe on port 9223.
// Asserts: console clean; frame cycling over 8 assets; trail particles spawn;
// transform carries scaleY + rotate; screenshots mid-flight. ASCII-only output.
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EXE = path.join(ROOT, 'dist', 'ChristmasLottery-1.1.9-portable.exe');
const SHOTS = path.join(ROOT, 'shots', 'exp');
const PORT = 9223;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0, passes = 0;
function ok(name, cond, extra) {
  if (cond) { passes++; console.log('PASS', name, extra || ''); }
  else { fails++; console.log('FAIL', name, extra || ''); }
}

async function main() {
  if (!fs.existsSync(EXE)) { console.log('FAIL exe missing', EXE); process.exit(1); }
  if (!fs.existsSync(SHOTS)) fs.mkdirSync(SHOTS, { recursive: true });
  const child = spawn(EXE, ['--remote-debugging-port=' + PORT], { detached: true, stdio: 'ignore' });
  child.unref();
  let targets = null;
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      targets = list.find((t) => t.type === 'page');
      if (targets) break;
    } catch (e) { /* not up yet */ }
  }
  if (!targets) { console.log('FAIL cdp target never appeared'); process.exit(1); }
  const ws = new WebSocket(targets.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const consoleErrs = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrs.push(JSON.stringify(m.params.args).slice(0, 200));
    if (m.method === 'Runtime.exceptionThrown') consoleErrs.push('EXC ' + JSON.stringify(m.params.exceptionDetails).slice(0, 200));
  };
  const send = (method, params) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const evalJs = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  await new Promise((res) => { ws.onopen = res; });
  await send('Runtime.enable');
  await send('Page.enable');
  await sleep(4000); // splash 1.6s + settle

  // home active?
  const homeActive = await evalJs(`document.getElementById('screen-home') && document.getElementById('screen-home').classList.contains('active')`);
  ok('home screen active', homeActive === true, 'got ' + homeActive);

  // frame cycling: sample src over ~1.2s, expect >=4 distinct of 8
  const srcs = new Set();
  for (let i = 0; i < 12; i++) {
    const s = await evalJs(`(document.querySelector('.home-sleigh')||{}).src || ''`);
    if (s) srcs.add(s.split('/').pop());
    await sleep(100);
  }
  ok('frame cycling >=4 distinct assets', srcs.size >= 4, 'distinct=' + srcs.size + ' [' + [...srcs].join(',') + ']');
  const validNames = [...srcs].every((s) => /^sleigh_run_f[1-8]\.png$/.test(s));
  ok('all sampled frames within f1..f8', validNames, [...srcs].join(','));

  // trail particles alive during flight
  let trailMax = 0;
  for (let i = 0; i < 10; i++) {
    const n = await evalJs(`document.querySelectorAll('.hs-trail').length`);
    trailMax = Math.max(trailMax, n || 0);
    await sleep(150);
  }
  ok('snow trail particles spawn (pool>0)', trailMax > 0, 'max=' + trailMax);

  // transform carries scaleY + rotate + bob (translate y not equal to base)
  const tf = await evalJs(`(document.querySelector('.home-sleigh')||{}).style ? document.querySelector('.home-sleigh').style.transform : ''`);
  ok('transform has scaleY', /scaleY\(/.test(tf), tf.slice(0, 120));
  ok('transform has rotate', /rotate\(/.test(tf), '');
  const op = await evalJs(`parseFloat((document.querySelector('.home-sleigh')||{}).style ? document.querySelector('.home-sleigh').style.opacity : '0')`);
  ok('opacity in flight > 0.2', op > 0.2, 'op=' + op);

  // screenshots mid-flight (two moments)
  const shot1 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, 'v119-flight-a.png'), Buffer.from(shot1.result.data, 'base64'));
  await sleep(6000);
  const shot2 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, 'v119-flight-b.png'), Buffer.from(shot2.result.data, 'base64'));
  ok('screenshots written', fs.statSync(path.join(SHOTS, 'v119-flight-a.png')).size > 10000);

  // trail pool cap respected (no DOM leak): count stays bounded
  const trailNow = await evalJs(`document.querySelectorAll('.hs-trail').length`);
  ok('trail pool bounded <=36', trailNow <= 36, 'now=' + trailNow);

  ok('console clean', consoleErrs.length === 0, consoleErrs.slice(0, 3).join(' | '));

  ws.close();
  try { process.kill(child.pid); } catch (e) { /* already gone */ }
  await sleep(1200);
  console.log('RESULT passes=' + passes + ' fails=' + fails);
  process.exit(fails === 0 ? 0 : 2);
}
main().catch((e) => { console.log('FAIL script error', String(e && e.message || e)); process.exit(1); });