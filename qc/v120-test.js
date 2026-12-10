// v120-test.js — v1.2.0 QC: packaged background video layer (assets/hs_bg_video.mp4) must
// actually play inside the asar build: readyState/autoplay/currentTime advancing + blend styles
// + home screenshot. Plus regression of v1.1.10 turnaround softening, lottery state hash
// unchanged, console clean, zero leftover processes. Self-contained CDP (global WebSocket).
// Launches dist exe on port 9223. ASCII-only.
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const EXE = path.join(ROOT, 'dist', 'ChristmasLottery-1.2.0-portable.exe');
const SHOTS = path.join(ROOT, 'shots', 'exp');
const PORT = 9223;
const STATE = path.join(process.env.APPDATA || '', 'ChristmasLottery', 'lottery-state.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
let fails = 0, passes = 0;
function ok(name, cond, extra) {
  if (cond) { passes++; console.log('PASS', name, extra || ''); }
  else { fails++; console.log('FAIL', name, extra || ''); }
}
function killAll() { try { execSync('taskkill /F /IM ChristmasLottery.exe /T', { stdio: 'ignore' }); } catch (e) {} }

async function main() {
  if (!fs.existsSync(EXE)) { console.log('FAIL exe missing', EXE); process.exit(1); }
  if (!fs.existsSync(SHOTS)) fs.mkdirSync(SHOTS, { recursive: true });
  const child = spawn(EXE, ['--remote-debugging-port=' + PORT], { detached: true, stdio: 'ignore' });
  child.unref();
  let target = null;
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      target = list.find((t) => t.type === 'page');
      if (target) break;
    } catch (e) { /* not up yet */ }
  }
  if (!target) { console.log('FAIL cdp target never appeared'); killAll(); process.exit(1); }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0; const pending = new Map(); const consoleErrs = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrs.push(JSON.stringify(m.params.args).slice(0, 200));
    if (m.method === 'Runtime.exceptionThrown') consoleErrs.push('EXC ' + JSON.stringify(m.params.exceptionDetails).slice(0, 200));
  };
  const send = (method, params) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const evalJs = async (expr, awaitPromise) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: !!awaitPromise });
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  await new Promise((res) => { ws.onopen = res; });
  await send('Runtime.enable'); await send('Page.enable');
  await sleep(4000); // splash 1.6s + settle

  const homeActive = await evalJs(`document.getElementById('screen-home') && document.getElementById('screen-home').classList.contains('active')`);
  ok('home screen active', homeActive === true, 'got ' + homeActive);
  const hasSeek = await evalJs(`typeof window.__hsSeek === 'function'`);
  ok('__hsSeek hook present', hasSeek === true);

  let stateBefore = 'NOFILE';
  try { stateBefore = sha(fs.readFileSync(STATE, 'utf8')); } catch (e) {}

  // transform well-formed mid-flight
  await evalJs(`window.__hsSeek(0.5)`); await sleep(250);
  const tf = await evalJs(`document.querySelector('.home-sleigh').style.transform`);
  ok('transform has scaleX', /scaleX\(/.test(tf), tf.slice(0, 90));
  ok('transform has scaleY', /scaleY\(/.test(tf), '');
  ok('transform has rotate', /rotate\(/.test(tf), '');

  // in-page turnaround sampler: [t, scaleX, scaleY, rotate] per rAF frame
  const samplerSrc = `window.__sampleTurn = function(pMid, durMs){ return new Promise(function(resolve){ window.__hsSeek(pMid); var img=document.querySelector('.home-sleigh'); var samples=[]; var start=performance.now(); function tick(){ var tf=img.style.transform||''; var mS=/scaleX\\(([-0-9.]+)\\)/.exec(tf); var mY=/scaleY\\(([-0-9.]+)\\)/.exec(tf); var mR=/rotate\\(([-0-9.]+)deg\\)/.exec(tf); samples.push([Math.round(performance.now()-start), mS?parseFloat(mS[1]):null, mY?parseFloat(mY[1]):null, mR?parseFloat(mR[1]):null]); if(performance.now()-start<durMs){ requestAnimationFrame(tick); } else { resolve(samples); } } requestAnimationFrame(tick); }); };`;
  await evalJs(samplerSrc);

  async function turnCheck(label, pMid) {
    const samples = await evalJs(`window.__sampleTurn(${pMid}, 1300)`, true);
    if (!Array.isArray(samples) || samples.length < 15) { ok(label + ' sampled', false, 'n=' + (samples ? samples.length : 'null')); return; }
    ok(label + ' sampled frames', samples.length >= 20, 'n=' + samples.length);
    const sxs = samples.map((s) => (s[1] !== null && s[2] ? s[1] / s[2] : null)).filter((v) => v !== null); // recover sx = scaleX/scaleY
    const minSx = Math.min(...sxs), maxSx = Math.max(...sxs);
    ok(label + ' facing flip completes (sx spans -1..1)', minSx < -0.5 && maxSx > 0.5, 'min=' + minSx.toFixed(2) + ' max=' + maxSx.toFixed(2));
    const lastSx = sxs[sxs.length - 1];
    ok(label + ' recovers after turn (|sx|>0.7)', Math.abs(lastSx) > 0.7, 'last=' + lastSx.toFixed(2));
    const minY = Math.min(...samples.map((s) => s[2]).filter((v) => v !== null));
    ok(label + ' turn dip keeps scaleY>=0.5', minY >= 0.5, 'minY=' + minY.toFixed(3));
    // smoothness: max per-frame delta of sx and rotate (soft turn => deltas stay small)
    let maxDs = 0, maxDr = 0;
    for (let i = 1; i < samples.length; i++) {
      const a = sxs[i - 1], b = sxs[i]; if (a !== null && b !== null) maxDs = Math.max(maxDs, Math.abs(b - a));
      const ra = samples[i - 1][3], rb = samples[i][3]; if (ra !== null && rb !== null) maxDr = Math.max(maxDr, Math.abs(rb - ra));
    }
    ok(label + ' sx gradual (max |dsx|/frame <= 0.35)', maxDs <= 0.35, 'maxDs=' + maxDs.toFixed(3));
    ok(label + ' rotate gradual (max |drot|/frame <= 10deg)', maxDr <= 10, 'maxDr=' + maxDr.toFixed(2));
    // compact profile (downsample ~every 5th frame) to eyeball gradual-vs-snap
    const prof = [];
    for (let i = 0; i < samples.length; i += 5) { const s = samples[i]; prof.push(s[0] + 'ms sx=' + (s[1] !== null && s[2] ? (s[1] / s[2]).toFixed(2) : '?') + ' rot=' + (s[3] === null ? '?' : s[3].toFixed(1))); }
    console.log('PROFILE ' + label + ' :: ' + prof.join(' | '));
  }

  await turnCheck('LEFT-turn', 0.35);
  await sleep(250);
  await turnCheck('RIGHT-turn', 0.72);

  // flipbook across each turnaround: before / at / after
  async function flipbook(tag, pStart) {
    for (let k = 0; k < 3; k++) {
      await evalJs(`window.__hsSeek(${(pStart + k * 0.016).toFixed(3)})`);
      await sleep(380); // let facing/pitch/bank filters settle
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(SHOTS, `v120-flip-${tag}${k + 1}.png`), Buffer.from(shot.result.data, 'base64'));
    }
  }
  await flipbook('L', 0.336);
  await flipbook('R', 0.712);
  const fb = ['L1', 'L2', 'L3', 'R1', 'R2', 'R3'].every((t) => { try { return fs.statSync(path.join(SHOTS, `v120-flip-${t}.png`)).size > 10000; } catch (e) { return false; } });
  ok('flipbook screenshots written (6)', fb);

  // single hero turnaround shots (kept from v1110 naming for continuity)
  await evalJs(`window.__hsSeek(0.36)`); await sleep(450);
  let shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, 'v120-turn-left.png'), Buffer.from(shot.result.data, 'base64'));
  await evalJs(`window.__hsSeek(0.74)`); await sleep(450);
  shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, 'v120-turn-right.png'), Buffer.from(shot.result.data, 'base64'));

  const trailNow = await evalJs(`document.querySelectorAll('.hs-trail').length`);
  ok('trail pool bounded <=36', trailNow <= 36, 'now=' + trailNow);

  // v1.2.0: background video layer must actually play inside the packaged (asar) build
  const vidInfo = await evalJs(`(function(){ var v=document.getElementById('hs-bg-video'); if(!v) return null; var cs=getComputedStyle(v); return { readyState:v.readyState, paused:v.paused, duration:v.duration, w:v.videoWidth, h:v.videoHeight, display:cs.display, blend:cs.mixBlendMode, opacity:cs.opacity, err: v.error ? v.error.code : 0, src:v.currentSrc }; })()`);
  ok('bg video element present', vidInfo !== null);
  if (vidInfo) {
    ok('bg video metadata loaded (readyState>=2, videoWidth>0)', vidInfo.readyState >= 2 && vidInfo.w > 0, 'rs=' + vidInfo.readyState + ' w=' + vidInfo.w + ' h=' + vidInfo.h);
    ok('bg video autoplay (not paused)', vidInfo.paused === false, 'paused=' + vidInfo.paused);
    ok('bg video no media error', vidInfo.err === 0, 'errCode=' + vidInfo.err + ' src=' + String(vidInfo.src).slice(-40));
    ok('bg video visible styles (screen blend, opacity 0.75, display!=none)', vidInfo.blend === 'screen' && Math.abs(parseFloat(vidInfo.opacity) - 0.75) < 0.01 && vidInfo.display !== 'none', 'blend=' + vidInfo.blend + ' op=' + vidInfo.opacity + ' disp=' + vidInfo.display);
    const vt0 = await evalJs(`document.getElementById('hs-bg-video').currentTime`);
    await sleep(1200);
    const vt1 = await evalJs(`document.getElementById('hs-bg-video').currentTime`);
    ok('bg video currentTime advancing', vt1 > vt0 + 0.5, 't0=' + vt0 + ' t1=' + vt1);
  }
  await evalJs(`window.__hsSeek(0.5)`); await sleep(300);
  const shotV = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, 'v120-bgvideo-home.png'), Buffer.from(shotV.result.data, 'base64'));
  ok('bgvideo home screenshot written', fs.statSync(path.join(SHOTS, 'v120-bgvideo-home.png')).size > 10000);

  ok('console clean', consoleErrs.length === 0, consoleErrs.slice(0, 3).join(' | '));

  let stateAfter = 'NOFILE';
  try { stateAfter = sha(fs.readFileSync(STATE, 'utf8')); } catch (e) {}
  ok('lottery state unchanged during QC', stateBefore === stateAfter, 'before=' + String(stateBefore).slice(0, 12) + ' after=' + String(stateAfter).slice(0, 12));

  ws.close();
  try { process.kill(child.pid); } catch (e) {}
  await sleep(800);
  killAll();
  await sleep(1500);
  let remaining = '';
  try { remaining = execSync('tasklist /FI "IMAGENAME eq ChristmasLottery.exe" /FO CSV /NH', { stdio: 'pipe' }).toString(); } catch (e) {}
  ok('zero ChristmasLottery processes after QC', remaining.indexOf('ChristmasLottery.exe') === -1, remaining.replace(/\s+/g, ' ').slice(0, 100));
  console.log('RESULT passes=' + passes + ' fails=' + fails);
  process.exit(fails === 0 ? 0 : 2);
}
main().catch((e) => { console.log('FAIL script error', String((e && e.message) || e)); killAll(); process.exit(1); });
