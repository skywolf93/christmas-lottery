/* shots-before111 — 主舞台视觉升级前基线截图（1.1.0 win-unpacked + 标准 6 人状态） */
const { connect, sleep } = require('./exp-lib.js');
const fs = require('fs');
const path = require('path');
const OUT = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\before111\\';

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
  await sleep(2800); // splash 1.6s + 首页入场
  await shot(api, 'b0-home.png');

  await api.clickSel('#home-start');
  await sleep(900);
  await shot(api, 'b1-draw-idle.png');

  await api.clickSel('#btn-draw');
  await sleep(1300);
  await shot(api, 'b2-spin.png');

  await sleep(2600); // ~3.9s：spin 结束，仪式盒落下/抖动段
  await shot(api, 'b3-box.png');

  await sleep(1600); // ~5.5s：爆发+名字 slam 段
  await shot(api, 'b3b-name.png');

  await sleep(4300); // 仪式收尾
  await shot(api, 'b4-after-win.png');

  await api.clickSel('#btn-back');
  await sleep(800);
  await api.clickSel('#home-setting');
  await sleep(800);
  await shot(api, 'b5-setting.png');

  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 100); uniq[k] = (uniq[k] || 0) + 1; }
  console.log('LOGS', JSON.stringify(uniq));
  await api.close();
  process.exit(0);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
