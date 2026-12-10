/* shots-112-c5 — Cycle 5 视觉证据：home 标题扫光窗口 + 灯串呼吸 + draw idle 牌呼吸 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(2600); // splash + 首页入场
  await sleep(4000); // ~6.6s：titleGlint 扫光窗口（2.4+6*0.62=6.12 → 7.32s）
  await api.shot('c5-home-glint.png');
  const t = await api.evalJs(`getComputedStyle(document.querySelector('.home-title')).animationName`);
  console.log('TITLE_ANIM', t);
  const g = await api.evalJs(`getComputedStyle(document.querySelector('.home-garland')).animationName`);
  console.log('GARLAND_ANIM', g);
  await api.evalJs('document.activeElement && document.activeElement.blur()');
  await api.key('s', 'KeyS', 83);
  await sleep(500);
  await api.clickSel('#btn-start');
  await sleep(900);
  await api.shot('c5-draw-idle.png');
  const m = await api.evalJs(`getComputedStyle(document.getElementById('machine-marquee')).animationName`);
  const l = await api.evalJs(`getComputedStyle(document.querySelector('.machine-lamps.mt')).animationName`);
  console.log('MARQUEE_ANIM', m, 'LAMP_ANIM', l);
  await api.close();
  console.log('C5_DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
