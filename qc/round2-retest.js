/* Round 2 复测 v2：先清空名单（removeName 会连带清掉 BAK 里已有的 drawn 记录，避免 winner-list 起步非空污染断言） */
const { connect, sleep } = require('./exp-lib.js');
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const APP_DIR = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery';
const APP_EXE = path.join(APP_DIR, 'dist', 'ChristmasLottery-1.1.8-portable.exe');
const BAK = 'C:\\Users\\user\\.openclaw\\workspace\\tmp\\lottery-state.r2-bak.json';
const STATE = (process.env.APPDATA || '') + '\\ChristmasLottery\\lottery-state.json';

const R = [];
function check(name, pass, detail) {
  R.push({ name, pass: !!pass, detail: String(detail === undefined ? '' : detail).slice(0, 300) });
  console.log((pass ? 'PASS' : 'FAIL'), name, String(detail === undefined ? '' : detail).slice(0, 300));
}
function killDebugApps() {
  try {
    const ps = 'Get-CimInstance Win32_Process | Where-Object { ($_.Name -like \'ChristmasLottery*\') -or ($_.CommandLine -match \'remote-debugging-port=9223\') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }';
    execSync('powershell -NoProfile -Command "' + ps + '"', { stdio: 'pipe' });
  } catch (e) { /* noop */ }
}

(async () => {
  let api = null;
  try {
    spawn(APP_EXE, ['--remote-debugging-port=9223'], { cwd: APP_DIR, detached: true, stdio: 'ignore' }).unref();
    api = await connect();
    await sleep(2600);

    // 起步状态记录（BAK 可能自带 drawn）
    const bootWinners = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
    console.log('INFO boot winner-list entries =', bootWinners);

    // 清空名单：removeName 连带清 drawn → winner-list 应归零
    await api.clickSel('#home-setting'); await sleep(650);
    for (let i = 0; i < 40; i++) {
      const n = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
      if (!n) break;
      await api.evalJs(`(()=>{const x=document.querySelector('#name-list .name-chip .chip-x');if(x)x.click();return 1})()`);
      await sleep(60);
    }
    const chipsLeft = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
    check('RT_roster_cleared', chipsLeft === 0, 'chips=' + chipsLeft);

    // 批量加 10 个Guest
    const bulk = Array.from({ length: 10 }, (_, i) => 'Guest' + i).join('\n');
    await api.clickSel('#btn-bulk'); await sleep(450);
    await api.evalJs(`document.getElementById('bulk-text').focus()`);
    await api.typeText(bulk);
    await api.clickSel('#bulk-ok'); await sleep(800);
    const chipsNow = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
    check('RT_bulk_10', chipsNow === 10, 'chips=' + chipsNow);

    // 导航：blur → Escape → home → #home-start → draw
    await api.evalJs(`document.activeElement && document.activeElement.blur()`);
    await api.key('Escape', 'Escape', 27); await sleep(600);
    check('RT_nav_home', await api.evalJs(`document.getElementById('screen-home').classList.contains('active')`));
    await api.clickSel('#home-start'); await sleep(800);
    check('RT_on_draw_screen', await api.evalJs(`document.getElementById('screen-draw').classList.contains('active')`));

    // 抽 1 次（此时 winner-list 必为空，轮询安全）
    const w0 = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
    check('RT_winner_list_empty_before_draw', w0 === 0, 'winners=' + w0);
    await api.clickSel('#btn-draw'); await sleep(300);
    let wins = 0;
    for (let i = 0; i < 50; i++) {
      wins = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
      if (wins >= 1) break;
      await sleep(400);
    }
    check('RT_one_winner', wins === 1, 'winners=' + wins);

    // 重置：确认弹窗 → #confirm-ok（文案「确 定」）
    await api.clickSel('#btn-reset'); await sleep(400);
    check('RT_confirm_open', await api.evalJs(`!document.getElementById('modal-confirm').classList.contains('hidden')`));
    const okTxt = await api.evalJs(`(()=>{const b=document.getElementById('confirm-ok');if(!b)return 'NO_BTN';b.click();return b.textContent.replace(/\\s+/g,'')})()`);
    check('RT_confirm_ok_clicked', okTxt === '确定', 'btn text=' + JSON.stringify(okTxt));
    await sleep(700);
    const wAfter = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
    check('RT_reset_cleared', wAfter === 0, 'winners=' + wAfter);
    const lbl = await api.evalJs(`(()=>{const b=document.getElementById('btn-draw');const s=b.querySelector('.btn-label');return (s?s.textContent:'')+'|disabled='+b.disabled})()`);
    check('RT_label_after_reset', lbl.indexOf('开始抽奖') === 0, lbl);

    // 取消路径：再抽 1 次 → 重置 → 取消 → 记录保留、弹窗关闭
    await api.clickSel('#btn-draw'); await sleep(300);
    wins = 0;
    for (let i = 0; i < 50; i++) {
      wins = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
      if (wins >= 1) break;
      await sleep(400);
    }
    check('RT_second_draw_ok', wins === 1, 'winners=' + wins);
    await api.clickSel('#btn-reset'); await sleep(400);
    await api.clickSel('#confirm-cancel'); await sleep(400);
    const wCancel = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
    const modalGone = await api.evalJs(`document.getElementById('modal-confirm').classList.contains('hidden')`);
    check('RT_cancel_keeps_records', wCancel === 1 && modalGone, 'winners=' + wCancel + ' modalHidden=' + modalGone);

    const errs = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR|LOG_ERROR/.test(l));
    check('RT_console_clean', errs.length === 0, errs.slice(0, 3).join(' | '));
    await api.shot('r2-retest.png');
    await api.close();
  } catch (e) {
    check('FATAL', false, e.message);
    try { if (api) await api.close(); } catch (e2) { /* noop */ }
  } finally {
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
