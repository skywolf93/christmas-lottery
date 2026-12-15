// tools/probe-geom.js — 抽奖屏 HUD 几何探针（v1.5.3，Zac「全面检查」验证用）
// 多视口启动 electron + CDP：切到抽奖屏、注入获奖行、逐尺寸量所有 HUD 元素 rect，
// 对照背景图特征区（窗/壁炉/壁灯/树/礼物/地毯/机器区）断言零错配，并截屏存证。
// 用法：node tools/probe-geom.js   → 全 PASS exit 0，任一 FAIL exit 1
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, execSync } = require('child_process');

const APP = path.resolve(__dirname, '..');
const EXE = path.join(APP, 'node_modules', 'electron', 'dist', 'electron.exe');
const UD = path.join(APP, 'tmp', 'probe_ud_geom');
const OUT = path.resolve(APP, '..', '.scratch');
const PORT = 9224;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const HARD = setTimeout(() => { log('HARD_TIMEOUT'); cleanup(); process.exit(2); }, 150000);

let child = null;
function cleanup() { if (child && child.pid) { try { execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' }); } catch (e) { } } }

function getTargets() {
  return new Promise((res, rej) => {
    const req = http.get(`http://127.0.0.1:${PORT}/json/list`, r => {
      let d = ''; r.on('data', c => d += c);
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    });
    req.on('error', rej); req.setTimeout(3000, () => { req.destroy(new Error('timeout')); });
  });
}

// 页面内采集器（经 '(' + fn + ')()' 包装在渲染进程执行）
function collect() {
  var sec = document.getElementById('screen-draw');
  var bg = sec.querySelector('.draw-bg');
  var bw = bg.clientWidth, bh = bg.clientHeight;
  var IMG_W = 1536, IMG_H = 1024;
  var s = Math.max(bw / IMG_W, bh / IMG_H), w = IMG_W * s, h = IMG_H * s;
  var ox = (bw - w) / 2, oy = (bh - h) / 2;
  var sr = sec.getBoundingClientRect();
  var Z = {
    win: [0.154, 0.088, 0.375, 0.638],
    garland: [0.0, 0.0, 0.167, 0.125],
    fire: [0.0, 0.375, 0.16, 0.88],
    sconceL: [0.4125, 0.30, 0.4625, 0.40],
    sconceR: [0.7375, 0.30, 0.7875, 0.40],
    tree: [0.771, 0.175, 0.971, 0.825],
    treeTop: [0.771, 0.175, 0.971, 0.72],
    gifts: [0.771, 0.7625, 0.929, 0.875],
    rug: [0.23, 0.819, 0.77, 0.98],
    machine: [0.454, 0.30, 0.748, 0.604],
    wains: [0, 0.63, 1, 0.63]
  };
  function z2v(z) { return { l: sr.left + ox + z[0] * w, t: sr.top + oy + z[1] * h, r: sr.left + ox + z[2] * w, b: sr.top + oy + z[3] * h }; }
  function R(sel) { var el = sec.querySelector(sel); if (!el) return null; var r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, cx: (r.left + r.right) / 2, w: r.width, h: r.height }; }
  var out = { vw: innerWidth, vh: innerHeight, stageCx: sr.left + ox + (0.454 + 0.147) * w, zones: {}, els: {} };
  for (var k in Z) out.zones[k] = z2v(Z[k]);
  ['#machine', '.back-btn', '.stage-label', '.stage-sub', '.draw-controls', '.stats-row', '.console-panel', '.side-col', '.winners-panel'].forEach(function (sel) { out.els[sel] = R(sel); });
  out.tagCount = sec.querySelectorAll('#sock-tags .sock-tag:not(.hidden)').length;
  return out;
}

function inter(a, b) { return !!a && !!b && a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.t < b.b - 0.5 && b.t < a.b - 0.5; }
const near = (a, b, tol) => Math.abs(a - b) <= tol;

async function main() {
  fs.rmSync(UD, { recursive: true, force: true });
  child = spawn(EXE, ['--remote-debugging-port=' + PORT, '--user-data-dir=' + UD, APP], { stdio: 'ignore' });
  log('electron spawned pid', child.pid);
  let targets = null;
  for (let i = 0; i < 30 && !targets; i++) { await sleep(1000); try { targets = await getTargets(); } catch (e) { } }
  if (!targets) throw new Error('CDP never came up');
  const page = targets.find(t => t.type === 'page');
  if (!page) throw new Error('no page target');

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params) => new Promise((res, rej) => {
    const i = ++id; pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params: params || {} }));
    setTimeout(() => { if (pending.has(i)) { pending.delete(i); rej(new Error(method + ' timeout')); } }, 10000);
  });
  const evalJs = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) throw new Error('page eval: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 300));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  await new Promise(res => ws.onopen = res);
  await send('Runtime.enable'); await send('Page.enable');
  await sleep(2200);

  // 走到抽奖屏（与 smoke-rec.js 相同的已验证路径）
  await evalJs(`document.getElementById('home-setting').click()`); await sleep(800);
  await evalJs(`document.getElementById('btn-bulk').click()`); await sleep(600);
  await evalJs(`(()=>{const t=document.getElementById('bulk-text');t.value='Ann\\nBo\\nCid';t.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('bulk-ok').click();return 1})()`);
  await sleep(800);
  await evalJs(`document.getElementById('btn-start').click()`); await sleep(1400);
  // 注入 5 条获奖行：撑高 side-col（测 maxHeight 封顶）+ 触发 syncSocks
  await evalJs(`(()=>{const ul=document.getElementById('winner-list');const names=['Ann','Bo','Cid','Dee','Eve'];for(let i=0;i<5;i++){const li=document.createElement('li');li.className='gold';li.innerHTML='<span class="w-round">#'+(i+1)+'</span><span class="w-name">'+names[i]+'</span><span class="w-time">12:0'+i+'</span>';ul.appendChild(li);}return ul.children.length})()`);
  await sleep(400);

  const SIZES = [[2560, 1388], [1920, 1080], [1366, 768], [1024, 640]];
  let fails = 0;
  for (const [W, H] of SIZES) {
    await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await sleep(900);
    const g = await evalJs('(' + collect.toString() + ')()');
    const E = g.els, Zz = g.zones;
    const checks = [];
    const ck = (name, cond) => checks.push([name, !!cond]);
    // 回归：机器仍锚定在图内机器区
    ck('machine@zone', near(E['#machine'].l, Zz.machine.l, 4) && near(E['#machine'].t, Zz.machine.t, 4) && near(E['#machine'].r, Zz.machine.r, 4) && near(E['#machine'].b, Zz.machine.b, 4));
    // 首页按钮：左上墙面，不碰窗/灯带/壁炉
    ck('back!win', !inter(E['.back-btn'], Zz.win));
    ck('back!garland', !inter(E['.back-btn'], Zz.garland));
    ck('back!fire', !inter(E['.back-btn'], Zz.fire));
    ck('back!side', !inter(E['.back-btn'], E['.side-col']));
    // 标题/副标题：机器中轴上方，不压机器/壁灯/窗
    ck('label@axis', near(E['.stage-label'].cx, g.stageCx, 3));
    ck('label!machine', !inter(E['.stage-label'], Zz.machine));
    ck('label!sconces', !inter(E['.stage-label'], Zz.sconceL) && !inter(E['.stage-label'], Zz.sconceR));
    ck('label!win', !inter(E['.stage-label'], Zz.win));
    ck('label above mtop', E['.stage-label'].b <= Zz.machine.t + 2);
    ck('sub@axis', near(E['.stage-sub'].cx, g.stageCx, 3));
    ck('sub!machine', !inter(E['.stage-sub'], Zz.machine));
    ck('sub above mtop', E['.stage-sub'].b <= Zz.machine.t + 2);
    // 控制条/统计条：机器中轴，不碰机器/树/礼物/窗/壁炉
    ck('ctl@axis', near(E['.draw-controls'].cx, g.stageCx, 3));
    ck('ctl clean', !inter(E['.draw-controls'], Zz.machine) && !inter(E['.draw-controls'], Zz.treeTop) && !inter(E['.draw-controls'], Zz.gifts) && !inter(E['.draw-controls'], Zz.win) && !inter(E['.draw-controls'], Zz.fire));
    ck('stats@axis', near(E['.stats-row'].cx, g.stageCx, 3));
    ck('stats clean', !inter(E['.stats-row'], Zz.machine) && !inter(E['.stats-row'], Zz.treeTop) && !inter(E['.stats-row'], Zz.gifts) && !inter(E['.stats-row'], Zz.win) && !inter(E['.stats-row'], Zz.fire));
    // 获奖记录：不压机器/壁灯/窗/树/礼物/控制条/统计条；底不越地毯(软)+不出屏
    const side = E['.side-col'];
    ck('side!machine', !inter(side, Zz.machine));
    ck('side!sconces', !inter(side, Zz.sconceL) && !inter(side, Zz.sconceR));
    ck('side!win', !inter(side, Zz.win));
    ck('side!tree', !inter(side, Zz.tree));
    ck('side!gifts', !inter(side, Zz.gifts));
    ck('side!ctl/stats', !inter(side, E['.draw-controls']) && !inter(side, E['.stats-row']));
    ck('side above rug', side.b <= Math.min(Zz.rug.t, g.vh - 4) + 8);
    ck('side in screen', side.r <= g.vw - 2 && side.t >= 46 && side.l >= 2);
    // v1.5.4：控制台节奏/标题呼吸感/首页按钮灯带对齐/记录面板窗轴居中
    const con = E['.console-panel'];
    ck('console@axis', near(con.cx, g.stageCx, 3));
    ck('console!machine', !inter(con, Zz.machine));
    ck('console under mbot', con.t >= Zz.machine.b + 4);
    ck('console on rug', con.b <= Zz.rug.t + 2);
    ck('console in screen', con.b <= g.vh - 4 && con.t >= 50);
    ck('stats-ctl 20px', near(E['.draw-controls'].t - E['.stats-row'].b, 20, 6));
    ck('back@garland+20', near(E['.back-btn'].t, Zz.garland.b + 20, 6));
    ck('label@mtop-120', near(E['.stage-label'].t, Zz.machine.t - 120, 6));
    ck('sub@mtop-64', near(E['.stage-sub'].t, Zz.machine.t - 64, 6));
    ck('label-sub gap', E['.stage-sub'].t - E['.stage-label'].b >= 10);
    ck('side@wains', side.t - Zz.wains.t >= 6 && side.t - Zz.wains.t <= 34);
    ck('side@win-axis', Math.abs(side.cx - (Zz.win.l + Zz.win.r) / 2) <= 8);
    // 截图存证
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 });
    fs.writeFileSync(path.join(OUT, `geom_${W}x${H}.jpg`), Buffer.from(shot.result.data, 'base64'));

    const bad = checks.filter(x => !x[1]);
    fails += bad.length;
    log(`--- ${W}x${H}: ${checks.length - bad.length}/${checks.length} PASS` + (bad.length ? ' FAIL: ' + bad.map(b => b[0]).join(', ') : ''));
    log(`    back=[${E['.back-btn'].l.toFixed(0)},${E['.back-btn'].t.toFixed(0)}-${E['.back-btn'].r.toFixed(0)},${E['.back-btn'].b.toFixed(0)}] side=[${side.l.toFixed(0)},${side.t.toFixed(0)}-${side.r.toFixed(0)},${side.b.toFixed(0)}] con=[${con.l.toFixed(0)},${con.t.toFixed(0)}-${con.r.toFixed(0)},${con.b.toFixed(0)}] rugGap=${(Zz.rug.t - con.b).toFixed(0)} axis=${g.stageCx.toFixed(0)} tags=${g.tagCount}`);
  }

  try { ws.close(); } catch (e) { }
  cleanup();
  clearTimeout(HARD);
  log(fails === 0 ? 'PROBE_ALL_PASS' : `PROBE_FAILS=${fails}`);
  process.exit(fails === 0 ? 0 : 1);
}

main().catch(e => { log('PROBE_ERROR', e.message); cleanup(); clearTimeout(HARD); process.exit(1); });
