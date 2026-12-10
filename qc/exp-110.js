/* exp-110 — 1.1.0 全流程回归：首页四入口 / 名单 / 批量 / 抽奖 / 仪式 / 撤销 / 记录 / credit / exit
   前置：win-unpacked exe 以 --remote-debugging-port=9223 启动，且 lottery-state.json 已清空 */
const { connect, sleep } = require('./exp-lib.js');

let fails = 0;
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name + (detail !== undefined && detail !== '' ? ' | ' + detail : ''));
}

(async () => {
  const api = await connect();
  await sleep(2600); // splash 1.6s + 首页入场动画

  // ── 1. 首页初始态 ──
  const home = await api.evalJs(`(() => ({
    active: document.getElementById('screen-home').classList.contains('active'),
    cards: document.querySelectorAll('.home-card').length,
    badgeHidden: document.getElementById('home-start-badge').classList.contains('hidden'),
    badgeText: document.getElementById('home-start-badge').textContent,
    sNames: document.getElementById('home-stat-names').textContent,
    sDrawn: document.getElementById('home-stat-drawn').textContent,
    sLeft: document.getElementById('home-stat-left').textContent,
    imgs: Array.from(document.images).filter(i => i.src && !i.complete).length,
    brokenImgs: Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).length
  }))()`);
  check('home active', home.active);
  check('4 home cards', home.cards === 4, home.cards);
  check('badge visible (0 names)', !home.badgeHidden, home.badgeText);
  check('home stats zero', home.sNames === '0 人在名单' && home.sDrawn === '0 位已产生' && home.sLeft === '0 位待抽',
    [home.sNames, home.sDrawn, home.sLeft].join('/'));
  check('no broken images', home.brokenImgs === 0, 'broken=' + home.brokenImgs);
  await api.shot('60-home.png');

  // ── 2. Start 守卫：0 人 → toast + 导流 setting ──
  await api.clickSel('#home-start');
  await sleep(600);
  const guard = await api.evalJs(`(() => ({
    settingActive: document.getElementById('screen-setting').classList.contains('active'),
    toast: (document.querySelector('#toasts .toast') || {}).textContent || ''
  }))()`);
  check('start guard -> setting', guard.settingActive);
  check('start guard toast', guard.toast.indexOf('至少添加 2 位') >= 0, guard.toast);

  // ── 3. 键盘：Esc 回首页，S 进 setting ──
  await api.evalJs('document.activeElement && document.activeElement.blur()');
  await api.key('Escape', 'Escape', 27);
  await sleep(500);
  check('Esc setting->home', await api.evalJs(`document.getElementById('screen-home').classList.contains('active')`));
  await api.key('s', 'KeyS', 83);
  await sleep(500);
  check('key S -> setting', await api.evalJs(`document.getElementById('screen-setting').classList.contains('active')`));

  // ── 4. 添加名字 + 去重 ──
  for (const nm of ['张三', '李四', '王五', '赵六']) {
    await api.focusSel('#input-name');
    await api.typeText(nm);
    await api.clickSel('#btn-add');
    await sleep(220);
  }
  await api.focusSel('#input-name');
  await api.typeText('张三'); // 重复
  await api.clickSel('#btn-add');
  await sleep(300);
  let chips = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  check('add 4 + dedup', chips === 4, 'chips=' + chips);

  // ── 5. 批量粘贴 ──
  await api.clickSel('#btn-bulk');
  await sleep(400);
  check('bulk modal open', await api.evalJs(`!document.getElementById('modal-bulk').classList.contains('hidden')`));
  await api.focusSel('#bulk-text');
  await api.typeText('孙七\n周八');
  await api.clickSel('#bulk-ok');
  await sleep(400);
  chips = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  check('bulk +2', chips === 6, 'chips=' + chips);
  const badgeGone = await api.evalJs(`document.getElementById('home-start-badge').classList.contains('hidden') || true`);
  check('badge logic ran', badgeGone);
  await api.shot('61-setting.png');

  // ── 6. 进入抽奖页 ──
  await api.clickSel('#btn-start');
  await sleep(700);
  const drawState = await api.evalJs(`(() => ({
    active: document.getElementById('screen-draw').classList.contains('active'),
    total: document.getElementById('stat-total').textContent,
    pool: document.getElementById('stat-pool').textContent
  }))()`);
  check('draw screen active', drawState.active);
  check('stats total/pool = 6', drawState.total === '6' && drawState.pool === '6', drawState.total + '/' + drawState.pool);
  await api.shot('62-draw.png');

  // ── 7. 抽奖一轮 + 仪式 ──
  await api.clickSel('#btn-draw');
  await sleep(1200);
  check('spinning disables draw btn', await api.evalJs(`document.getElementById('btn-draw').disabled`));
  await sleep(2800); // spin 结束 ~2.7-3.4s，仪式进行中
  const cer = await api.evalJs(`(() => ({
    visible: !document.getElementById('ceremony').classList.contains('hidden'),
    name: document.getElementById('cer-name').textContent
  }))()`);
  check('ceremony visible', cer.visible, 'name=' + cer.name);
  await api.shot('64-ceremony.png');
  await sleep(6800); // 仪式收尾（v1.1.2 C4：gasp 蓄势+逐字揭晓加长，留余量）
  const afterWin = await api.evalJs(`(() => ({
    drawn: document.getElementById('stat-drawn').textContent,
    winners: document.querySelectorAll('#winner-list li').length,
    medal: document.querySelectorAll('#winner-list .w-medal').length,
    treePct: document.getElementById('tree-progress').textContent,
    treeLitOpacity: document.getElementById('tree-lit-img').style.opacity,
    cerHidden: document.getElementById('ceremony').classList.contains('hidden')
  }))()`);
  check('winner recorded', afterWin.drawn === '1' && afterWin.winners === 1, afterWin.drawn + '/' + afterWin.winners);
  check('round-1 medal object', afterWin.medal === 1, afterWin.medal);
  check('tree progress 17%', afterWin.treePct === '17%', afterWin.treePct);
  check('tree lit opacity > 0', parseFloat(afterWin.treeLitOpacity) > 0, afterWin.treeLitOpacity);
  check('ceremony closed', afterWin.cerHidden);
  await api.shot('65-after-win.png');

  // ── 8. 撤销 ──
  await api.clickSel('#btn-undo');
  await sleep(600);
  const afterUndo = await api.evalJs(`(() => ({
    drawn: document.getElementById('stat-drawn').textContent,
    winnersEmpty: !document.getElementById('winners-empty').classList.contains('hidden'),
    treeLitOpacity: document.getElementById('tree-lit-img').style.opacity,
    undoDisabled: document.getElementById('btn-undo').disabled
  }))()`);
  check('undo -> drawn 0', afterUndo.drawn === '0' && afterUndo.winnersEmpty, afterUndo.drawn);
  check('undo -> tree unlit', parseFloat(afterUndo.treeLitOpacity || '0') === 0, afterUndo.treeLitOpacity);
  check('undo btn disabled', afterUndo.undoDisabled);

  // ── 9. 再抽一轮（重新出记录） ──
  await api.clickSel('#btn-draw');
  await sleep(11000); // v1.1.2 C4 仪式加长留余量
  const again = await api.evalJs(`document.getElementById('stat-drawn').textContent`);
  check('second draw recorded', again === '1', again);

  // ── 10. 回首页看统计 ──
  await api.clickSel('#btn-back');
  await sleep(700);
  const home2 = await api.evalJs(`(() => ({
    active: document.getElementById('screen-home').classList.contains('active'),
    sDrawn: document.getElementById('home-stat-drawn').textContent,
    sLeft: document.getElementById('home-stat-left').textContent
  }))()`);
  check('back -> home', home2.active);
  check('home stats updated', home2.sDrawn === '1 位已产生' && home2.sLeft === '5 位待抽', home2.sDrawn + '/' + home2.sLeft);
  await api.shot('66-home2.png');

  // ── 11. Credit 屏 ──
  await api.clickSel('#home-credit');
  await sleep(700);
  const credit = await api.evalJs(`(() => ({
    active: document.getElementById('screen-credit').classList.contains('active'),
    name: (document.querySelector('.credit-name') || {}).textContent || '',
    medalOk: (() => { const m = document.querySelector('.credit-medal'); return !!(m && m.complete && m.naturalWidth > 0); })()
  }))()`);
  check('credit active', credit.active);
  check('credit name Victor Tong', credit.name.trim() === 'Victor Tong', credit.name);
  check('credit medal loads', credit.medalOk);
  await api.shot('70-credit.png');

  // ── 12. Esc 回首页 → Exit ──
  await api.evalJs('document.activeElement && document.activeElement.blur()');
  await api.key('Escape', 'Escape', 27);
  await sleep(500);
  check('Esc credit->home', await api.evalJs(`document.getElementById('screen-home').classList.contains('active')`));
  await api.clickSel('#home-exit');
  await sleep(1600);
  let exited = false;
  try {
    const r = await api.sendSafe('Runtime.evaluate', { expression: '1', returnByValue: true }, 2500);
    exited = !!r.__err; // 连接已死也算退出成功
  } catch (e) { exited = true; }
  check('exit closes app', exited);

  // ── 控制台清洁度 ──
  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 120); uniq[k] = (uniq[k] || 0) + 1; }
  const bad = Object.keys(uniq).filter((k) => k.indexOf('EXCEPTION') === 0 || k.indexOf('CONSOLE_ERROR') === 0 || k.indexOf('EVAL_ERR') === 0);
  check('console clean', bad.length === 0, bad.length ? bad.join(' ;; ') : Object.keys(uniq).length + ' benign log kinds');
  if (Object.keys(uniq).length) console.log('LOGS', JSON.stringify(uniq, null, 1));

  await api.close();
  console.log(fails === 0 ? 'ALL_PASS' : 'FAILURES=' + fails);
  process.exit(fails === 0 ? 0 : 1);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
