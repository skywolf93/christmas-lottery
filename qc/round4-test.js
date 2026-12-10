/* Round 4：里程碑触发（25%/50%）+ reduced-motion 兜底 + F11 全屏 + credit 屏 + 声音开关 */
const { connect, sleep } = require('./exp-lib.js');
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const APP_DIR = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery';
const APP_EXE = path.join(APP_DIR, 'dist', 'ChristmasLottery-1.1.8-portable.exe');
const BAK = 'C:\\Users\\user\\.openclaw\\workspace\\tmp\\lottery-state.r2-bak.json';
const STATE = (process.env.APPDATA || '') + '\\ChristmasLottery\\lottery-state.json';

// fixture：4 人名单、无获奖记录、声音开 —— 第 1 抽=25% 里程碑，第 2 抽=50%
const FIXTURE = {
  version: 2,
  names: [
    { id: 'a1', name: 'Alice' },
    { id: 'b2', name: 'Bob' },
    { id: 'c3', name: 'Carol' },
    { id: 'd4', name: 'Dave' }
  ],
  drawn: [],
  sound: true
};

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
    killDebugApps();
    await sleep(800);
    fs.writeFileSync(STATE, JSON.stringify(FIXTURE), 'utf8');

    spawn(APP_EXE, ['--remote-debugging-port=9223'], { cwd: APP_DIR, detached: true, stdio: 'ignore' }).unref();
    api = await connect();
    await sleep(2600);

    const winCount = () => api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).length`);
    const waitWinners = async (target, timeoutMs) => {
      const t1 = Date.now();
      while (Date.now() - t1 < timeoutMs) {
        const w = await winCount();
        if (w >= target) return w;
        await sleep(300);
      }
      return await winCount();
    };

    // ===== Phase 1: 导航到 draw 屏 =====
    await api.clickSel('#home-start'); await sleep(800);
    check('M_on_draw', await api.evalJs(`document.getElementById('screen-draw').classList.contains('active')`));

    // ===== Phase 2: 里程碑 25% / 50% =====
    await api.clickSel('#btn-draw'); await sleep(300);
    await waitWinners(1, 25000);
    const body25 = await api.evalJs(`document.body.textContent`);
    check('M_milestone_25', body25.indexOf('25%') >= 0, body25.indexOf('25% 达成') >= 0 ? 'text found' : 'not in body snapshot');

    await api.clickSel('#btn-draw'); await sleep(300);
    await waitWinners(2, 25000);
    const body50 = await api.evalJs(`document.body.textContent`);
    check('M_milestone_50', body50.indexOf('50%') >= 0 || body50.indexOf('过半') >= 0, body50.indexOf('过半') >= 0 ? 'text found' : 'not in body snapshot');

    // ===== Phase 3: reduced-motion 兜底（模拟偏好 → reload → 抽奖仍正常完成）=====
    await api.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await api.send('Page.reload');
    await sleep(3500);
    api.logs.length = 0;
    await api.clickSel('#home-start'); await sleep(800);
    const t0 = Date.now();
    await api.clickSel('#btn-draw');
    await waitWinners(3, 25000);
    const dur = Date.now() - t0;
    const errsRM = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR/.test(l));
    check('RM_reduced_draw_ok', errsRM.length === 0, 'duration=' + dur + 'ms errs=' + errsRM.slice(0, 2).join('|'));
    await api.send('Emulation.setEmulatedMedia', { features: [] });

    // ===== Phase 4: F11 全屏切换不报错、应用仍响应 =====
    await api.key('F11', 'F11', 122); await sleep(800);
    await api.key('F11', 'F11', 122); await sleep(800);
    const errsFs = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR/.test(l));
    check('FS_f11_clean', errsFs.length === 0, errsFs.slice(0, 2).join('|'));
    // 全屏切换后导航仍工作：Escape → home
    await api.key('Escape', 'Escape', 27); await sleep(700);
    check('FS_nav_after_f11', await api.evalJs(`document.getElementById('screen-home').classList.contains('active')`));

    // ===== Phase 5: credit 屏 + 声音开关 =====
    await api.clickSel('#home-credit'); await sleep(700);
    check('CR_credit_screen', await api.evalJs(`document.getElementById('screen-credit').classList.contains('active')`));
    await api.key('Escape', 'Escape', 27); await sleep(600);
    await api.key('m', 'KeyM', 77); await sleep(400); // 静音
    await api.key('m', 'KeyM', 77); await sleep(400); // 恢复
    const errsEnd = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR|LOG_ERROR/.test(l));
    check('R4_console_clean', errsEnd.length === 0, errsEnd.slice(0, 3).join(' | '));
    await api.shot('r4-final.png');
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
