/* exp-c — 边界体验：A 重启持久化 / B 里程碑(25/50/75/100) / C 池空 / D 单人 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  const t0 = Date.now();
  const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s]`, ...a);
  const poll = async (expr, ms, iv) => { const end = Date.now() + ms; while (Date.now() < end) { try { if (await api.evalJs(expr)) return true; } catch (e) { /* keep */ } await sleep(iv || 150); } return false; };
  const snap = async (tag) => {
    const s = await api.evalJs(`(() => ({
      chips: document.querySelectorAll('.name-chip').length,
      pool: document.getElementById('stat-pool').textContent,
      drawn: document.getElementById('stat-drawn').textContent,
      total: document.getElementById('stat-total').textContent,
      label: document.getElementById('stage-label').textContent,
      winners: document.querySelectorAll('#winner-list li').length,
      tree: document.getElementById('tree-progress').textContent,
      milestoneOn: !document.getElementById('milestone').classList.contains('hidden'),
      milestoneText: document.getElementById('milestone-text').textContent,
      drawBtn: document.getElementById('btn-draw').textContent.trim() + (document.getElementById('btn-draw').disabled ? ' [dis]' : ''),
      screenRoster: document.getElementById('screen-roster').classList.contains('active'),
      busy: window.Ceremony ? window.Ceremony.busy : null
    }))()`);
    log(tag, JSON.stringify(s));
    return s;
  };
  const drawOnce = async (tag) => {
    await api.clickSel('#btn-draw');
    const started = await poll('window.Ceremony && window.Ceremony.busy === true', 9000);
    if (!started) { log('NO_CEREMONY', tag); return null; }
    const ended = await poll('window.Ceremony && window.Ceremony.busy === false', 12000);
    if (!ended) log('CEREMONY_STUCK', tag);
    await sleep(700);
    return snap(tag);
  };
  const trimTo = async (n) => {
    // 在名单屏从尾部删除 chip 直到剩 n 个
    for (let guard = 0; guard < 30; guard++) {
      const cur = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
      if (cur <= n) break;
      await api.evalJs(`(() => { const xs = document.querySelectorAll('.chip-x'); xs[xs.length-1].click(); })()`);
      await sleep(220);
    }
  };

  await api.bringToFront();
  await sleep(2000);

  // ── A. 持久化：App 在 exp-b 之后被杀掉重启，状态应完整恢复（13 人 / 已抽 1 / Bob）
  const a = await snap('PERSIST');
  log('PERSIST_OK=', a.chips === 13 && a.drawn === '1' && a.winners === 1);
  await api.shot('40-persist.png');

  // ── B. 裁到 4 人，连抽 4 次验里程碑 25/50/75/100
  if (!a.screenRoster) { await api.key('Escape', 'Escape', 27); await sleep(500); }
  await trimTo(4);
  const names4 = await api.evalJs(`Array.from(document.querySelectorAll('.name-chip span')).map(s => s.textContent)`);
  log('ROSTER_4', JSON.stringify(names4));
  await api.shot('41-roster-4.png');
  await api.clickSel('#btn-start');
  await sleep(700);
  for (let i = 1; i <= 4; i++) {
    const s = await drawOnce('DRAW_' + i);
    if (s) log('MILESTONE_' + i, s.milestoneOn + ' | ' + s.milestoneText + ' | tree=' + s.tree + ' | pool=' + s.pool + ' | drawn=' + s.drawn + ' | btn=' + s.drawBtn);
    if (i < 4) await api.shot(`42-milestone-${i}.png`);
  }
  await api.shot('43-after-4draws.png');

  // ── C. 池空：按钮应禁用；JS 强点也不应崩/不应出赢家
  const c = await snap('POOL_EMPTY');
  await api.evalJs(`document.getElementById('btn-draw').click()`);
  await sleep(600);
  const c2 = await snap('POOL_EMPTY_CLICK');
  log('POOL_EMPTY_OK=', c.drawBtn.includes('[dis]') && c2.winners === 4 && c2.busy === false);
  await api.shot('44-pool-empty.png');

  // ── D. 重置 → 裁到 1 人 → 单人抽奖边界
  await api.clickSel('#btn-reset');
  await sleep(400);
  await api.clickSel('#confirm-ok');
  await sleep(700);
  await api.key('Escape', 'Escape', 27);
  await sleep(500);
  await trimTo(1);
  const names1 = await api.evalJs(`Array.from(document.querySelectorAll('.name-chip span')).map(s => s.textContent)`);
  log('ROSTER_1', JSON.stringify(names1));
  await api.clickSel('#btn-start');
  await sleep(700);
  const d = await drawOnce('DRAW_SINGLE');
  if (d) log('SINGLE_OK=', d.winners === 1 && d.pool === '0' && d.drawn === '1' && d.tree === '100%');
  await api.shot('45-single.png');

  // 控制台错误汇总
  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 90); uniq[k] = (uniq[k] || 0) + 1; }
  log('CONSOLE_UNIQ', JSON.stringify(uniq));
  await api.close();
  log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
