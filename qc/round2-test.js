/* Round 2：B4 重启持久化实测 + 500 人大名单压测 + 抽奖连点竞态 + 撤销/重置守卫 + 按钮文案刷新 */
const { connect, sleep } = require('./exp-lib.js');
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const APP_DIR = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery';
// node_modules/electron/dist 不完整（allowScripts 坑），QC 直接跑交付的 portable exe（测真实产物）
const APP_EXE = path.join(APP_DIR, 'dist', 'ChristmasLottery-1.1.7-portable.exe');
const BAK = 'C:\\Users\\user\\.openclaw\\workspace\\tmp\\lottery-state.r2-bak.json';
const STATE = (process.env.APPDATA || '') + '\\ChristmasLottery\\lottery-state.json';
const PORT = 9223;
const APP_ARGS = ['--remote-debugging-port=9223'];

const R = [];
function check(name, pass, detail) {
  R.push({ name, pass: !!pass, detail: String(detail === undefined ? '' : detail).slice(0, 300) });
  console.log((pass ? 'PASS' : 'FAIL'), name, String(detail === undefined ? '' : detail).slice(0, 300));
}

// 只杀本应用进程（名字 ChristmasLottery* 或命令行带 9223 调试端口），避免误伤其他 Electron 应用
function killDebugApps() {
  try {
    const ps = 'Get-CimInstance Win32_Process | Where-Object { ($_.Name -like \'ChristmasLottery*\') -or ($_.CommandLine -match \'remote-debugging-port=9223\') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }';
    execSync('powershell -NoProfile -Command "' + ps + '"', { stdio: 'pipe' });
  } catch (e) { /* noop */ }
}

async function cdpAlive() {
  try { const r = await fetch('http://127.0.0.1:' + PORT + '/json/list'); const j = await r.json(); return Array.isArray(j) && j.length > 0; } catch (e) { return false; }
}

async function waitClosed(timeoutMs) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) { if (!(await cdpAlive())) return true; await sleep(300); }
  return false;
}

(async () => {
  let api = null;
  try {
    // ========== Phase A: B4 重启持久化（200ms 防抖窗口内关窗） ==========
    api = await connect();
    await sleep(2600);
    const marker = 'R2Persist' + Date.now().toString(36).slice(-4);
    await api.clickSel('#home-setting'); await sleep(650);
    check('A_nav_setting', await api.evalJs(`document.getElementById('screen-setting').classList.contains('active')`));

    // 同一 tick：添加名字（触发 200ms 防抖）→ 立即 window.close()（模拟点 X 关窗，走 beforeunload 冲刷）
    const closedRes = await api.evalJs(`(()=>{const i=document.getElementById('input-name');i.value=${JSON.stringify(marker)};document.getElementById('btn-add').click();window.close();return 'CLOSE_SENT'})()`);
    check('A_close_sent', closedRes === 'CLOSE_SENT', closedRes);
    let closed = await waitClosed(5000);
    let closePath = 'window.close';
    if (!closed) {
      try { await api.send('Page.close'); } catch (e) { /* noop */ }
      closed = await waitClosed(4000);
      closePath = 'Page.close';
    }
    if (!closed) { killDebugApps(); closed = await waitClosed(4000); closePath = 'kill'; }
    check('A_app_closed', closed, 'path=' + closePath);
    await sleep(800);

    // 重启并验证 marker 是否落盘
    spawn(APP_EXE, APP_ARGS, { cwd: APP_DIR, detached: true, stdio: 'ignore' }).unref();
    api = await connect();
    await sleep(2600);
    await api.clickSel('#home-setting'); await sleep(650);
    const chipsAfter = await api.evalJs(`Array.from(document.querySelectorAll('#name-list .name-chip')).map(li=>{const s=li.querySelector('span');return s?s.textContent:'(editing)'})`);
    check('A_B4_persist_after_restart', chipsAfter.includes(marker), 'marker=' + marker + ' roster=' + JSON.stringify(chipsAfter).slice(0, 200));

    // ========== Phase B: 500 人大名单压测 ==========
    for (let i = 0; i < 80; i++) {
      const n = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
      if (!n) break;
      await api.evalJs(`(()=>{const x=document.querySelector('#name-list .name-chip .chip-x');if(x)x.click();return 1})()`);
      await sleep(50);
    }
    const emptyCount = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
    check('B_roster_cleared', emptyCount === 0, 'count=' + emptyCount);

    const names = Array.from({ length: 500 }, (_, i) => 'Guest' + String(i).padStart(3, '0'));
    const bulk1 = names.join('\n');
    await api.clickSel('#btn-bulk'); await sleep(450);
    await api.evalJs(`document.getElementById('bulk-text').focus()`);
    await api.typeText(bulk1);
    const t0 = Date.now();
    await api.clickSel('#bulk-ok');
    let count = 0, waited = 0;
    while (waited < 15000) {
      count = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
      if (count === 500) break;
      await sleep(250); waited += 250;
    }
    const elapsed = Date.now() - t0;
    check('B_bulk_500_added', count === 500, 'count=' + count + ' elapsed=' + elapsed + 'ms');

    // 再贴同一批 → 全重复，数量不变（跨批次去重）
    await api.clickSel('#btn-bulk'); await sleep(450);
    await api.evalJs(`document.getElementById('bulk-text').focus()`);
    await api.typeText(bulk1);
    await api.clickSel('#bulk-ok'); await sleep(1500);
    const count2 = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
    check('B_repaste_dedup', count2 === 500, 'count=' + count2);

    const rosterTxt = await api.evalJs(`document.getElementById('roster-count').textContent`);
    check('B_roster_count_text', rosterTxt === '500 人', rosterTxt);

    // ========== Phase C: 连点竞态 + 撤销/重置守卫 ==========
    await api.key('Escape', 'Escape', 27); await sleep(500);   // setting → home
    await api.clickSel('#btn-start'); await sleep(800);         // home → draw
    check('C_on_draw_screen', await api.evalJs(`document.getElementById('screen-draw').classList.contains('active')`));

    const winList = () => api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).map(li=>({r:(li.querySelector('.w-round')||{}).textContent||'',n:(li.querySelector('.w-name')||{}).textContent||''}))`);
    const waitWinners = async (target, timeoutMs) => {
      const t1 = Date.now();
      while (Date.now() - t1 < timeoutMs) {
        const w = await winList();
        if (w.length >= target) return w;
        await sleep(400);
      }
      return await winList();
    };
    const drawLabel = () => api.evalJs(`(()=>{const b=document.getElementById('btn-draw');const s=b.querySelector('.btn-label');return (s?s.textContent:'')+'|disabled='+b.disabled})()`);

    // 第 1 抽：8 连击 + 5 次 Space
    const rect = await api.rect('#btn-draw');
    for (let i = 0; i < 8; i++) { await api.mouse('mousePressed', rect.x, rect.y); await api.mouse('mouseReleased', rect.x, rect.y); await sleep(30); }
    for (let i = 0; i < 5; i++) { await api.key(' ', 'Space', 32); await sleep(40); }
    const w1 = await waitWinners(1, 25000);
    check('C_rapid_single_winner', w1.length === 1, 'winners=' + JSON.stringify(w1).slice(0, 150));
    check('C_rapid_round_1', w1[0] && w1[0].r === '#1', w1[0] && w1[0].r);
    check('C_rapid_name_in_pool', w1[0] && /^Guest\d{3}$/.test(w1[0].n), w1[0] && w1[0].n);

    // 第 2 抽
    await api.clickSel('#btn-draw'); await sleep(300);
    const w2 = await waitWinners(2, 25000);
    check('C_second_round_2', w2.length === 2 && w2.some((x) => x.r === '#2'), JSON.stringify(w2.map((x) => x.r)));

    // 第 3 抽：spin 期间狂点撤销 → 应被守卫忽略
    await api.clickSel('#btn-draw'); await sleep(150);
    for (let i = 0; i < 3; i++) { await api.clickSel('#btn-undo'); await sleep(50); }
    const w3 = await waitWinners(3, 25000);
    check('C_undo_during_spin_ignored', w3.length === 3, 'winners=' + w3.length);
    check('C_rounds_seq', JSON.stringify(w3.map((x) => x.r)) === JSON.stringify(['#3', '#2', '#1']), JSON.stringify(w3.map((x) => x.r)));

    // 撤销 ×3 → 0；检查按钮禁用 + 抽奖按钮文案是否刷新
    await api.clickSel('#btn-undo'); await sleep(350);
    await api.clickSel('#btn-undo'); await sleep(350);
    await api.clickSel('#btn-undo'); await sleep(350);
    const w0 = await winList();
    const undoDisabled = await api.evalJs(`document.getElementById('btn-undo').disabled`);
    check('C_undo_to_zero', w0.length === 0, 'winners=' + w0.length);
    check('C_undo_disabled_at_zero', undoDisabled === true, String(undoDisabled));
    const lblAfterUndo = await drawLabel();
    check('C_label_after_undo_zero', lblAfterUndo.indexOf('开始抽奖') === 0, lblAfterUndo);

    // 重抽 → round 应从 #1 开始
    await api.clickSel('#btn-draw'); await sleep(300);
    const w4 = await waitWinners(1, 25000);
    check('C_round_restart_at_1', w4.length === 1 && w4[0].r === '#1', JSON.stringify(w4.map((x) => x.r)));

    // spin 期间点重置 → 守卫忽略；ceremony 正常完成
    await api.clickSel('#btn-draw'); await sleep(150);
    await api.clickSel('#btn-reset'); await sleep(100);
    const w5 = await waitWinners(2, 25000);
    check('C_reset_during_spin_ignored', w5.length === 2, 'winners=' + w5.length);

    // 正常重置（走确认弹窗）
    await api.clickSel('#btn-reset'); await sleep(400);
    const confirmOpen = await api.evalJs(`!document.getElementById('modal-confirm').classList.contains('hidden')`);
    check('C_reset_confirm_open', confirmOpen);
    const okTxt = await api.evalJs(`(()=>{const b=Array.from(document.querySelectorAll('#modal-confirm button')).find((x)=>/确定|确认/.test(x.textContent));if(!b)return 'NO_OK_BTN';b.click();return b.textContent})()`);
    check('C_reset_confirm_ok', okTxt !== 'NO_OK_BTN', okTxt);
    await sleep(600);
    const w6 = await winList();
    check('C_reset_cleared', w6.length === 0, 'winners=' + w6.length);
    const lblAfterReset = await drawLabel();
    check('C_label_after_reset', lblAfterReset.indexOf('开始抽奖') === 0, lblAfterReset);

    // console 干净检查
    const errs = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR|LOG_ERROR/.test(l));
    check('C_console_clean', errs.length === 0, errs.slice(0, 3).join(' | '));

    await api.shot('r2-final.png');
    await api.close();
  } catch (e) {
    check('FATAL', false, e.message);
    try { if (api) await api.close(); } catch (e2) { /* noop */ }
  } finally {
    // ========== 清理：杀应用 + 还原 state ==========
    killDebugApps();
    await sleep(600);
    try {
      fs.copyFileSync(BAK, STATE);
      const h1 = crypto.createHash('sha256').update(fs.readFileSync(BAK)).digest('hex');
      const h2 = crypto.createHash('sha256').update(fs.readFileSync(STATE)).digest('hex');
      check('Z_state_restored', h1 === h2, h2.slice(0, 16));
    } catch (e) { check('Z_state_restored', false, e.message); }
    const pass = R.filter((x) => x.pass).length;
    console.log('SUMMARY', pass + '/' + R.length, 'PASS');
    console.log('FAILED_ITEMS', JSON.stringify(R.filter((x) => !x.pass), null, 1));
    process.exit(R.every((x) => x.pass) ? 0 : 1);
  }
})();
