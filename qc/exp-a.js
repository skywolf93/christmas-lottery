/* 体验场景 A：启动 → 撤销 → 开始 → 连抽 3 次（含仪式全程抓帧）→ 终态 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  const t0 = Date.now();
  const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s]`, ...a);

  await api.bringToFront();
  await sleep(2600); // splash 1.6s + 余量
  await api.shot('01-initial.png');

  const snap = async (tag) => {
    const s = await api.evalJs(`(() => ({
      rosterCount: document.getElementById('roster-count').textContent,
      chips: document.querySelectorAll('.name-chip').length,
      pool: document.getElementById('stat-pool').textContent,
      drawn: document.getElementById('stat-drawn').textContent,
      total: document.getElementById('stat-total').textContent,
      label: document.getElementById('stage-label').textContent,
      sub: document.getElementById('stage-sub').textContent,
      drawBtn: document.getElementById('btn-draw').textContent + (document.getElementById('btn-draw').disabled ? ' [disabled]' : ''),
      undoBtn: document.getElementById('btn-undo').disabled ? '[disabled]' : 'ok',
      winners: document.querySelectorAll('#winner-list li').length,
      tree: document.getElementById('tree-progress').textContent,
      screenRoster: document.getElementById('screen-roster').classList.contains('active'),
      screenDraw: document.getElementById('screen-draw').classList.contains('active'),
      ceremonyHidden: document.getElementById('ceremony').classList.contains('hidden'),
      busy: window.Ceremony ? window.Ceremony.busy : null
    }))()`);
    log(tag, JSON.stringify(s));
    return s;
  };

  await snap('INIT');

  // 1) 撤销（状态里 zac 已抽中 round1）
  await api.clickSel('#btn-undo');
  await sleep(700);
  await snap('AFTER_UNDO');
  await api.shot('02-after-undo.png');

  // 2) 进入抽奖屏
  await api.clickSel('#btn-start');
  await sleep(900);
  await snap('DRAW_SCREEN');
  await api.shot('03-draw-screen.png');

  // 轮询工具
  const poll = async (expr, timeoutMs, interval) => {
    const end = Date.now() + timeoutMs;
    while (Date.now() < end) {
      try { if (await api.evalJs(expr)) return true; } catch (e) { /* keep polling */ }
      await sleep(interval || 150);
    }
    return false;
  };

  // 3) 三次抽奖
  for (let i = 1; i <= 3; i++) {
    log('SPIN', i, 'click draw');
    await api.clickSel('#btn-draw');
    await sleep(1300);
    await api.shot(`1${i}-reel-spinning.png`);
    const started = await poll('window.Ceremony && window.Ceremony.busy === true', 8000);
    log('ceremony started:', started);
    if (!started) { await api.shot(`1${i}-NO_CEREMONY.png`); continue; }
    await sleep(150); await api.shot(`1${i}a-ceremony-box.png`);
    await sleep(1400); await api.shot(`1${i}b-ceremony-name.png`);
    await sleep(1700); await api.shot(`1${i}c-ceremony-hold.png`);
    const ended = await poll('window.Ceremony && window.Ceremony.busy === false', 9000);
    log('ceremony ended:', ended);
    await sleep(600);
    await snap(`AFTER_SPIN_${i}`);
    await api.shot(`1${i}d-after-ceremony.png`);
    await sleep(400);
  }

  // 4) 获奖名单 + 树进度
  const winners = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).map(li => li.textContent)`);
  log('WINNERS', JSON.stringify(winners));

  log('CONSOLE_ISSUES', JSON.stringify(api.logs, null, 1));
  await api.close();
  log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
