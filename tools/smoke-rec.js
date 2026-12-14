// tools/smoke-rec.js — 回归冒烟：idle → 批量加名 → 开始 → 悬念 → 横幅 → 赢家 全流程录屏（CDP screencast）。
// 用法：node tools/smoke-rec.js（独立 user-data-dir，不碰真实状态；看 PHASE/WINNER/帧数日志判绿）
// 2026-12-15 第二轮审计 N5：自 .scratch/record_v1411.js 提进仓库作回归资产。
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, execSync } = require('child_process');

const APP = path.resolve(__dirname, '..'); // repo root
const EXE = path.join(APP, 'node_modules', 'electron', 'dist', 'electron.exe');
const UD = path.join(APP, 'tmp', 'qc_ud_rec');
const FR = path.join(APP, 'tmp', 'rec_frames');
fs.rmSync(FR, { recursive: true, force: true });
fs.rmSync(UD, { recursive: true, force: true }); // fresh app state: no stale winners/names from prior runs
fs.mkdirSync(FR, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

// hard self-timeout (built-in watchdog)
const HARD = setTimeout(() => { log('HARD_TIMEOUT'); cleanup(); process.exit(2); }, 150000);

let child = null;
function cleanup() {
  if (child && child.pid) { try { execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' }); } catch (e) { } }
}

function getTargets() {
  return new Promise((res, rej) => {
    const req = http.get('http://127.0.0.1:9223/json/list', r => {
      let d = ''; r.on('data', c => d += c);
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    });
    req.on('error', rej); req.setTimeout(3000, () => { req.destroy(new Error('timeout')); });
  });
}

async function main() {
  // defensive: if a stale debug instance holds 9223, kill electron.exe first
  try { await getTargets(); log('stale 9223 detected, killing electron'); try { execSync('taskkill /IM electron.exe /F', { stdio: 'ignore' }); } catch (e) { } await sleep(1500); } catch (e) { }

  child = spawn(EXE, ['--remote-debugging-port=9223', '--user-data-dir=' + UD, APP], { stdio: 'ignore', detached: false });
  log('electron spawned pid', child.pid);

  let targets = null;
  for (let i = 0; i < 30 && !targets; i++) { await sleep(1000); try { targets = await getTargets(); } catch (e) { } }
  if (!targets) throw new Error('CDP never came up');
  const page = targets.find(t => t.type === 'page');
  if (!page) throw new Error('no page target');
  log('CDP target:', page.title || page.url);

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Page.screencastFrame') {
      const p = m.params;
      const n = frames.length + 1;
      frames.push({ n, ts: p.metadata.timestamp });
      fs.writeFileSync(path.join(FR, `f_${String(n).padStart(5, '0')}.jpg`), Buffer.from(p.data, 'base64'));
      send('Page.screencastFrameAck', { sessionId: p.sessionId }).catch(() => { });
    }
  };
  const send = (method, params) => new Promise((res, rej) => {
    const i = ++id; pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params: params || {} }));
    setTimeout(() => { if (pending.has(i)) { pending.delete(i); rej(new Error(method + ' timeout')); } }, 8000);
  });
  const evalJs = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  await new Promise(res => ws.onopen = res);
  await send('Runtime.enable'); await send('Page.enable');
  await sleep(2500); // app settle

  // setup BEFORE screencast so dialog/navigation junk stays out of the video
  await evalJs(`document.getElementById('home-setting').click()`); await sleep(900);
  await evalJs(`document.getElementById('btn-bulk').click()`); await sleep(700);
  await evalJs(`(()=>{const t=document.getElementById('bulk-text');t.value='Ann\\nBo\\nCid\\nDiana\\nEve\\nFay\\nGus\\nHo\\nIvy\\nJo\\nKay\\nLeo\\nMia\\nNeo\\nOra\\nPia\\nQua\\nRoy\\nSam\\nTia\\nUma\\nVal\\nWes\\nXan\\nYuri\\nZac';t.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('bulk-ok').click();return 1})()`);
  await sleep(900);
  await evalJs(`document.getElementById('btn-start').click()`); await sleep(1500);

  const frames = [];
  await send('Page.startScreencast', { format: 'jpeg', quality: 75, maxWidth: 1024, maxHeight: 640, everyNthFrame: 1 });
  log('screencast started');
  log('IDLE state, recording for 3.5s');
  await sleep(3500);

  await evalJs(`document.getElementById('btn-draw').click()`);
  log('draw clicked');
  const t0 = Date.now();
  let lastPhase = '';
  while (Date.now() - t0 < 12000) {
    const ph = ((await evalJs(`(document.getElementById('ceremony')||{dataset:{}}).dataset.phase||''`)) || '');
    if (ph && ph !== lastPhase) { lastPhase = ph; log('PHASE', ph, '@', Date.now() - t0); }
    if (ph === 'curtain') { break; }
    await sleep(150);
  }
  log('WINNER', await evalJs(`document.getElementById('cer-name') ? document.getElementById('cer-name').textContent : 'NO_EL'`));
  await sleep(3000); // winner pose on camera

  try { await send('Page.stopScreencast', {}); } catch (e) { }
  await sleep(500);
  log('frames captured:', frames.length);

  // concat list with real durations
  const lines = [];
  for (let i = 0; i < frames.length; i++) {
    lines.push(`file 'f_${String(frames[i].n).padStart(5, '0')}.jpg'`);
    let d = i < frames.length - 1 ? frames[i + 1].ts - frames[i].ts : 0.4;
    if (!(d > 0.02)) d = 0.033; if (d > 0.5) d = 0.5;
    lines.push(`duration ${d.toFixed(3)}`);
  }
  lines.push(`file 'f_${String(frames.length).padStart(5, '0')}.jpg'`);
  fs.writeFileSync(path.join(FR, 'concat.txt'), lines.join('\n'));
  log('concat.txt written, dur sum ~', lines.filter(l => l.startsWith('duration')).reduce((a, l) => a + parseFloat(l.split(' ')[1]), 0).toFixed(1), 's');

  clearTimeout(HARD);
  ws.close(); cleanup();
  process.exit(0);
}
main().catch(e => { log('ERR', e.message); clearTimeout(HARD); cleanup(); process.exit(1); });