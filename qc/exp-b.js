/* 体验场景 B：完整用户流程（名单管理 → 抽奖×3 → 里程碑 → 撤销/重置 → 快捷键 → 窗口） */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  const t0 = Date.now();
  const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s]`, ...a);
  const poll = async (expr, timeoutMs, interval) => {
    const end = Date.now() + timeoutMs;
    while (Date.now() < end) {
      try { if (await api.evalJs(expr)) return true; } catch (e) { /* keep */ }
      await sleep(interval || 150);
    }
    return false;
  };
  const snap = async (tag) => {
    const s = await api.evalJs(`(() => ({
      chips: document.querySelectorAll('.name-chip').length,
      count: document.getElementById('roster-count').textContent,
      pool: document.getElementById('stat-pool').textContent,
      drawn: document.getElementById('stat-drawn').textContent,
      total: document.getElementById('stat-total').textContent,
      label: document.getElementById('stage-label').textContent,
      drawBtn: document.getElementById('btn-draw').textContent.trim() + (document.getElementById('btn-draw').disabled ? ' [dis]' : ''),
      winners: document.querySelectorAll('#winner-list li').length,
      tree: document.getElementById('tree-progress').textContent,
      screenRoster: document.getElementById('screen-roster').classList.contains('active'),
      milestoneOn: !document.getElementById('milestone').classList.contains('hidden'),
      milestoneText: document.getElementById('milestone-text').textContent,
      busy: window.Ceremony ? window.Ceremony.busy : null,
      toasts: Array.from(document.querySelectorAll('.toast')).map(t => t.textContent)
    }))()`);
    log(tag, JSON.stringify(s));
    return s;
  };
  const addName = async (name) => {
    await api.focusSel('#input-name');
    await api.typeText(name);
    await api.key('Enter', 'Enter', 13, '\r');
    await sleep(260);
  };

  await api.bringToFront();
  await sleep(2400);

  // ── 1. 名单管理 ──
  for (const n of ['Zac', 'Pace', 'Den', 'Alice', 'Bob', 'Charlie', 'Diana', 'Evan']) await addName(n);
  await snap('ROSTER_8');
  await api.shot('20-roster-8.png');

  // 重复名字
  await addName('zac');
  await snap('DUP_ZAC');
  await api.shot('21-toast-dup.png');

  // 空名字
  await addName('   ');
  // 超长名字（30 字符 → 应截断到 24）
  await addName('ABCDEFGHIJKLMNOPQRSTUVWXYZABCD');
  const longChip = await api.evalJs(`(() => { const cs = document.querySelectorAll('.name-chip span'); return cs[cs.length-1].textContent + '|len=' + cs[cs.length-1].textContent.length; })()`);
  log('LONG_CHIP', longChip);

  // 批量粘贴（含重复）
  await api.clickSel('#btn-bulk');
  await sleep(400);
  await api.focusSel('#bulk-text');
  await api.typeText('Frank\nGrace\nZac\nHelen、Ivan；Kelly');
  await api.shot('22-bulk-modal.png');
  await api.clickSel('#bulk-ok');
  await sleep(600);
  await snap('AFTER_BULK');
  await api.shot('23-after-bulk.png');

  // 移除最后一个 chip（JS click）
  await api.evalJs(`document.querySelectorAll('.chip-x')[document.querySelectorAll('.chip-x').length-1].click()`);
  await sleep(500);
  await snap('AFTER_REMOVE_LAST');

  // 改名：点第一个 chip 的 span → 输入 → Enter
  await api.evalJs(`document.querySelector('.name-chip span').click()`);
  await sleep(300);
  await api.evalJs(`(() => { const i = document.querySelector('.name-chip input'); if (i) { i.value = ''; } return !!i; })()`);
  await api.typeText('ZacRenamed');
  await api.key('Enter', 'Enter', 13, '\r');
  await sleep(400);
  const renamed = await api.evalJs(`document.querySelector('.name-chip span').textContent`);
  log('RENAMED_FIRST_CHIP', renamed);
  await api.shot('24-after-rename.png');

  // ── 2. 开始抽奖 ──
  await api.clickSel('#btn-start');
  await sleep(900);
  await snap('DRAW_SCREEN');
  await api.shot('25-draw-screen.png');

  // ── 3. 三次抽奖 + 仪式 ──
  for (let i = 1; i <= 3; i++) {
    log('SPIN', i);
    await api.clickSel('#btn-draw');
    await sleep(1200);
    await api.shot(`26-${i}-reel.png`);
    const started = await poll('window.Ceremony && window.Ceremony.busy === true', 9000);
    if (!started) { log('NO_CEREMONY spin', i); await api.shot(`26-${i}-NO_CEREMONY.png`); continue; }
    await sleep(200); await api.shot(`27-${i}a-box.png`);
    await sleep(1200); await api.shot(`27-${i}b-name.png`);
    await sleep(1800); await api.shot(`27-${i}c-hold.png`);
    const ended = await poll('window.Ceremony && window.Ceremony.busy === false', 9000);
    if (!ended) log('CEREMONY_STUCK spin', i);
    await sleep(900);
    await snap(`AFTER_SPIN_${i}`);
    await api.shot(`28-${i}-after.png`);
  }

  // ── 4. 撤销 ──
  await api.clickSel('#btn-undo');
  await sleep(700);
  await snap('AFTER_UNDO');
  await api.shot('29-after-undo.png');

  // ── 5. 重置（先取消，再确认）──
  await api.clickSel('#btn-reset');
  await sleep(400);
  await api.shot('30-reset-confirm.png');
  await api.clickSel('#confirm-cancel');
  await sleep(300);
  await api.clickSel('#btn-reset');
  await sleep(400);
  await api.clickSel('#confirm-ok');
  await sleep(700);
  await snap('AFTER_RESET');
  await api.shot('31-after-reset.png');

  // ── 6. 快捷键 ──
  await api.key(' ', 'Space', 32);           // 空格 → 抽奖
  const spun = await poll('window.Ceremony && window.Ceremony.busy === true', 9000);
  log('SPACE_SPIN_ceremony:', spun);
  if (spun) { await poll('window.Ceremony && window.Ceremony.busy === false', 9000); await sleep(500); }
  await api.key('m', 'KeyM', 77, 'm');       // 静音
  await sleep(300);
  const soundBtn = await api.evalJs(`document.getElementById('btn-sound').textContent`);
  log('SOUND_BTN_AFTER_M', soundBtn);
  await api.key('m', 'KeyM', 77, 'm');       // 恢复
  await sleep(300);
  await api.key('Escape', 'Escape', 27);     // 回名单
  await sleep(500);
  await snap('AFTER_ESC');

  // ── 7. 全屏 + 最大化 ──
  await api.key('F11', 'F11', 122);
  await sleep(1200);
  await api.shot('32-fullscreen.png');
  await api.key('F11', 'F11', 122);
  await sleep(800);
  await api.clickSel('#btn-max');
  await sleep(900);
  await api.shot('33-maximized.png');
  await api.clickSel('#btn-max');
  await sleep(600);

  // ── 8. 汇总 ──
  const finalState = await api.evalJs(`(() => ({ chips: document.querySelectorAll('.name-chip').length, names: Array.from(document.querySelectorAll('.name-chip span')).map(s => s.textContent) }))()`);
  log('FINAL', JSON.stringify(finalState));
  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 90); uniq[k] = (uniq[k] || 0) + 1; }
  log('CONSOLE_UNIQ', JSON.stringify(uniq, null, 1));
  await api.close();
  log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
