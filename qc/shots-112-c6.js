/* shots-112-c6 — Cycle 6 候选目检：credit 屏 + 仪式前滚动相位（draw 后 ~4.1s 仪式出现前） */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(2600); // splash + 首页入场

  // A. Credit 屏
  await api.clickSel('#home-credit');
  await sleep(1400);
  await api.shot('c6-credit.png');
  const ca = await api.evalJs(`(() => {
    const g = (s) => { const e = document.querySelector(s); return e ? getComputedStyle(e).animationName : 'NONE'; };
    return { medal: g('.credit-medal'), drift: g('.credit-drift'), quote: g('.credit-quote'), name: g('.credit-name'), panel: g('.credit-panel') };
  })()`);
  console.log('CREDIT_ANIM ' + JSON.stringify(ca));
  await api.clickSel('#credit-back');
  await sleep(700);

  // B. 仪式前滚动相位
  await api.evalJs('document.activeElement && document.activeElement.blur()');
  await api.key('s', 'KeyS', 83);
  await sleep(500);
  await api.clickSel('#btn-start');
  await sleep(900);
  await api.clickSel('#btn-draw');
  for (const off of [1200, 2400, 3600]) {
    await sleep(1200);
    const st = await api.evalJs(`(() => {
      const scr = document.getElementById('screen-draw');
      const anims = [];
      scr.querySelectorAll('*').forEach((e) => {
        const a = getComputedStyle(e).animationName;
        if (a && a !== 'none') anims.push((e.id || String(e.className).slice(0, 24)) + ':' + a.slice(0, 40));
      });
      return { cerHidden: document.getElementById('ceremony').classList.contains('hidden'), anims: anims.slice(0, 14) };
    })()`);
    console.log('ROLL ' + off + ' ' + JSON.stringify(st));
    await api.shot('c6-roll' + off + '.png');
  }
  await sleep(8500); // 等仪式收尾
  await api.close();
  console.log('C6_DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
