/* shots-111-c3 — Cycle 3 验证：idle 徽记 + 仪式序列（礼盒退场/名字/字幕无压叠） */
const { connect, sleep } = require('./exp-lib.js');
const fs = require('fs');
const path = require('path');
const OUT = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\c3\\';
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
  await sleep(1200);
  await shot(api, 'c3-idle.png');

  await api.clickSel('#btn-draw');
  await sleep(4600);  // 仪式起：礼盒落定/抖动段
  await shot(api, 'c3-cer-box.png');

  await sleep(1600);  // ~6.2s：名字 slam / 礼盒退场
  await shot(api, 'c3-cer-name.png');

  await sleep(1800);  // ~8.0s：名字+字幕定格，礼盒应已消失
  await shot(api, 'c3-cer-settled.png');

  await sleep(3000);  // ~11s：仪式收尾回舞台
  await shot(api, 'c3-win.png');

  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 120); uniq[k] = (uniq[k] || 0) + 1; }
  console.log('LOGS', JSON.stringify(uniq));
  await api.close();
  process.exit(0);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
