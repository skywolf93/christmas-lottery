// fs-114: post-fix visual verify — CDP shot first, fallback: OS-activate window + desktop capture
const { connect, sleep } = require('./exp-lib.js');
const { execSync } = require('child_process');
const fs = require('fs');
const SHOTS = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\exp\\';
const QC = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\qc\\';

async function cdpShot(api, name) {
  try {
    const r = await api.send('Page.captureScreenshot', { format: 'png' }, 20000);
    if (r && r.result && r.result.data) {
      fs.writeFileSync(SHOTS + name, Buffer.from(r.result.data, 'base64'));
      console.log('SHOT', name);
      return true;
    }
  } catch (e) { console.log('SHOT_FAIL', name, e.message.slice(0, 80)); }
  return false;
}
function desk(tag) {
  console.log('CAP', tag, execSync(`powershell -NoProfile -ExecutionPolicy Bypass -File "${QC}cap.ps1" -Path "${SHOTS}${tag}.png"`, { encoding: 'utf8' }).trim());
}
function fg() { console.log(execSync(`powershell -NoProfile -ExecutionPolicy Bypass -File "${QC}fg.ps1"`, { encoding: 'utf8' }).trim()); }

(async () => {
  const api = await connect();
  await sleep(1200);
  // window is currently maximized in result state; CDP capture is unreliable while occluded -> activate + desktop capture
  fg(); await sleep(900); desk('fs114-max-desk');
  await api.clickSel('#btn-max');
  await sleep(1000);
  fg(); await sleep(700);
  if (!(await cdpShot(api, 'fs114-win-cdp.png'))) desk('fs114-win-desk');  const m = await api.evalJs(`(() => { const g = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }; return { vw: innerWidth, vh: innerHeight, layout: g('.draw-layout'), stage: g('.stage-panel'), winners: g('.winners-panel') }; })()`);
  console.log('METRICS_WIN', JSON.stringify(m));
  console.log('LOGS', JSON.stringify(api.logs.slice(0, 10)));
  console.log('FS_DONE');
  api.close();
})().catch((e) => { console.error('FS_ERR', e.message); process.exit(1); });