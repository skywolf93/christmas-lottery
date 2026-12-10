// fs-113: verify fullscreen layout fix via desktop capture (CDP screenshot times out at 2560x1390)
const { connect, sleep } = require('./exp-lib.js');
const { execSync } = require('child_process');
const SHOTS = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\exp\\';

function cap(tag) {
  const out = execSync(`powershell -NoProfile -ExecutionPolicy Bypass -File "C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\qc\\cap.ps1" -Path "${SHOTS}${tag}.png"`, { encoding: 'utf8' }).trim();
  console.log('CAP', tag, out);
}

(async () => {
  const api = await connect();
  await sleep(1800);
  await api.bringToFront();
  await sleep(300);
  cap('fs113-win-home');
  await api.clickSel('#home-start');
  await sleep(900);
  await api.bringToFront();
  cap('fs113-win-draw-idle');
  // draw one round to reach result state (state restored afterwards from backup)
  await api.clickSel('#btn-draw');
  await sleep(12500);
  await api.bringToFront();
  cap('fs113-win-draw-result');
  await api.clickSel('#btn-max');
  await sleep(1000);
  await api.bringToFront();
  cap('fs113-max-draw-result');
  const m = await api.evalJs(`(() => { const g = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }; return { vw: innerWidth, vh: innerHeight, layout: g('.draw-layout'), stage: g('.stage-panel'), winners: g('.winners-panel'), stats: g('.stats-row'), side: g('.side-col') }; })()`);
  console.log('METRICS_MAX', JSON.stringify(m));
  console.log('LOGS', JSON.stringify(api.logs.slice(0, 10)));
  console.log('FS_DONE');
  api.close();
})().catch((e) => { console.error('FS_ERR', e.message); process.exit(1); });