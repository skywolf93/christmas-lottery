/* shots-111-c2 — Cycle 2 滚轮排版/节奏验证（idle 清晰 / spin 收敛 / settle 停稳 / win 自适应） */
const { connect, sleep } = require('./exp-lib.js');
const fs = require('fs');
const path = require('path');
const OUT = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\c2\\';
fs.mkdirSync(OUT, { recursive: true });

async function shot(api, name) {
  const r = await api.sendSafe('Page.captureScreenshot', { format: 'png' }, 8000);
  if (r && r.result && r.result.data) {
    fs.writeFileSync(path.join(OUT, name), Buffer.from(r.result.data, 'base64'));
    console.log('SHOT', name);
  } else {
    console.log('SHOT_FAIL', name, r && r.__err);
  }
}

(async () => {
  const api = await connect();
  await sleep(2800);
  await api.clickSel('#home-start');
  await sleep(900);
  await shot(api, 'c2-idle.png');

  await api.clickSel('#btn-draw');
  await sleep(1200);
  await shot(api, 'c2-spin.png');

  await sleep(2100); // ~3.3s：减速尾段
  await shot(api, 'c2-decel.png');

  await sleep(7600); // 仪式收尾 → win
  await shot(api, 'c2-win.png');

  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 120); uniq[k] = (uniq[k] || 0) + 1; }
  console.log('LOGS', JSON.stringify(uniq));
  await api.close();
  process.exit(0);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
