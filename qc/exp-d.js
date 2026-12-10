/* exp-d — 单人抽奖 NO_CEREMONY 诊断：JS click vs 鼠标 click 对照 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  const log = (...a) => console.log(...a);
  const st = () => api.evalJs(`(() => ({
    screenRoster: document.getElementById('screen-roster').classList.contains('active'),
    pool: document.getElementById('stat-pool').textContent,
    drawn: document.getElementById('stat-drawn').textContent,
    chips: document.querySelectorAll('.name-chip').length,
    label: document.getElementById('stage-label').textContent,
    sub: document.getElementById('stage-sub').textContent,
    drawBtn: document.getElementById('btn-draw').textContent.trim() + (document.getElementById('btn-draw').disabled ? ' [dis]' : ''),
    startBtn: document.getElementById('btn-start').textContent.trim() + (document.getElementById('btn-start').disabled ? ' [dis]' : ''),
    busy: window.Ceremony ? window.Ceremony.busy : null,
    modal: document.getElementById('confirm-modal') ? document.getElementById('confirm-modal').className : 'no-el'
  }))()`);
  await api.bringToFront();
  await sleep(1500);
  log('NOW', JSON.stringify(await st()));

  // 对照 1：JS click btn-start
  await api.evalJs(`document.getElementById('btn-start').click()`);
  await sleep(600);
  log('AFTER_JS_START', JSON.stringify(await st()));

  // 对照 2：JS click btn-draw，观察 label 是否变「好运降临中」+ busy 轨迹
  await api.evalJs(`document.getElementById('btn-draw').click()`);
  for (let i = 0; i < 10; i++) {
    await sleep(1000);
    const s = await st();
    log('t+' + (i + 1) + 's', JSON.stringify(s));
    if (s.busy === false && i >= 3) break;
  }
  await api.shot('46-single-diag.png');

  // 对照 3：回到名单屏，用鼠标 clickSel 再走一遍（验证 harness 点击路径）
  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 120); uniq[k] = (uniq[k] || 0) + 1; }
  log('CONSOLE', JSON.stringify(uniq));
  await api.close();
  log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
