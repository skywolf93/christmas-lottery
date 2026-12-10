/* cmp-111 — 1.1.1 基线对比图：与 1.1.2 的 c5-home-glint / c5-draw-idle / c4-a5300 同相位同偏移拍摄 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(2600);
  await sleep(4000); // 与 c5-home-glint 同偏移（~6.6s）
  await api.shot('cmp-home.png');
  await api.evalJs('document.activeElement && document.activeElement.blur()');
  await api.key('s', 'KeyS', 83);
  await sleep(500);
  await api.clickSel('#btn-start');
  await sleep(900);
  await api.shot('cmp-draw-idle.png');
  await api.clickSel('#btn-draw');
  await sleep(5300); // 与 c4-a5300 同偏移：1.1.1 旧揭晓相位
  await api.shot('cmp-ceremony.png');
  await sleep(6000);
  await api.close();
  console.log('CMP_DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
