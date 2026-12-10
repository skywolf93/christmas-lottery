/* Round 3：v1 旧档迁移实测（B5）+ resize 中动画路径 + goDraw <2 人守卫 */
const { connect, sleep } = require('./exp-lib.js');
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const APP_DIR = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery';
const APP_EXE = path.join(APP_DIR, 'dist', 'ChristmasLottery-1.1.8-portable.exe');
const BAK = 'C:\\Users\\user\\.openclaw\\workspace\\tmp\\lottery-state.r2-bak.json';
const STATE = (process.env.APPDATA || '') + '\\ChristmasLottery\\lottery-state.json';

// v1 旧档 fixture：无 version 字段；名字带空白+超长；drawn 缺 id/round 不完整
const LONG = 'AVeryLongNameExceedingTheTwentyFourCharacterLimitAbc';
const FIXTURE = {
  names: [
    { id: 'n1', name: '  OldUser  ' },
    { id: 'n2', name: LONG }
  ],
  drawn: [
    { name: 'OldUser', at: 1796786406355 }
  ],
  sound: false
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
    // Phase 0：确保应用未运行 → 写入 v1 fixture
    killDebugApps();
    await sleep(800);
    fs.writeFileSync(STATE, JSON.stringify(FIXTURE), 'utf8');

    spawn(APP_EXE, ['--remote-debugging-port=9223'], { cwd: APP_DIR, detached: true, stdio: 'ignore' }).unref();
    api = await connect();
    await sleep(2600);

    // 版本页脚
    const foot = await api.evalJs(`document.querySelector('.home-foot')?document.querySelector('.home-foot').textContent:''`);
    check('R3_version_footer_118', foot.indexOf('v1.1.8') >= 0, foot);

    // ===== Phase 1: v1 迁移（B5/B7）=====
    const homeStats = await api.evalJs(`({names:document.getElementById('home-stat-names').textContent,drawn:document.getElementById('home-stat-drawn').textContent,left:document.getElementById('home-stat-left').textContent})`);
    check('V1_home_stats', homeStats.names.indexOf('2') >= 0 && homeStats.drawn === '1 位已产生' && homeStats.left === '1 位待抽', JSON.stringify(homeStats));

    await api.clickSel('#home-setting'); await sleep(650);
    const chips = await api.evalJs(`Array.from(document.querySelectorAll('#name-list .name-chip')).map(li=>{const s=li.querySelector('span');return s?s.textContent:'(editing)'})`);
    const expect24 = LONG.slice(0, 24);
    check('V1_names_trimmed', chips[0] === 'OldUser', JSON.stringify(chips));
    check('V1_names_24cap', chips[1] === expect24, 'got=' + JSON.stringify(chips[1]) + ' len=' + (chips[1] || '').length);

    // draw 屏：drawn 回填 id 后 OldUser 不应漏出奖池 → pool=1
    await api.evalJs(`document.activeElement && document.activeElement.blur()`);
    await api.key('Escape', 'Escape', 27); await sleep(600);
    await api.clickSel('#home-start'); await sleep(800);
    const poolTxt = await api.evalJs(`document.getElementById('stat-pool').textContent`);
    check('V1_pool_excludes_backfilled', poolTxt === '1', 'stat-pool=' + poolTxt);
    const wl = await api.evalJs(`Array.from(document.querySelectorAll('#winner-list li')).map(li=>({r:(li.querySelector('.w-round')||{}).textContent||'',n:(li.querySelector('.w-name')||{}).textContent||''}))`);
    check('V1_drawn_loaded', wl.length === 1 && wl[0].n === 'OldUser' && wl[0].r === '#1', JSON.stringify(wl));

    // ===== Phase 2: resize 中动画路径（home 雪橇活跃时改窗口尺寸）=====
    await api.key('Escape', 'Escape', 27); await sleep(700); // draw → home
    await api.send('Emulation.setDeviceMetricsOverride', { width: 900, height: 600, deviceScaleFactor: 1, mobile: false });
    await sleep(1500);
    const innerW = await api.evalJs(`window.innerWidth`);
    const errsMid = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR/.test(l)).length;
    check('RS_resize_applied_no_err', innerW === 900 && errsMid === 0, 'innerW=' + innerW + ' errs=' + errsMid);
    await api.send('Emulation.clearDeviceMetricsOverride');
    await sleep(1000);
    const innerW2 = await api.evalJs(`window.innerWidth`);
    const errsEnd = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR/.test(l));
    check('RS_resize_back_clean', innerW2 > 900 && errsEnd.length === 0, 'innerW=' + innerW2 + ' errs=' + errsEnd.slice(0, 2).join('|'));

    // ===== Phase 3: goDraw <2 人守卫 =====
    // 删掉 n2 → names=1；home-start 应 toast + 回 setting 屏
    await api.clickSel('#home-setting'); await sleep(650);
    await api.evalJs(`(()=>{const x=document.querySelector('#name-list .name-chip .chip-x');if(x)x.click();return 1})()`);
    await sleep(400);
    const chipsLeft = await api.evalJs(`document.querySelectorAll('#name-list .name-chip').length`);
    check('GD_one_name_left', chipsLeft === 1, 'chips=' + chipsLeft);
    await api.evalJs(`document.activeElement && document.activeElement.blur()`);
    await api.key('Escape', 'Escape', 27); await sleep(600);
    await api.clickSel('#home-start'); await sleep(600);
    const toSetting = await api.evalJs(`document.getElementById('screen-setting').classList.contains('active')`);
    const toastTxt = await api.evalJs(`Array.from(document.querySelectorAll('#toasts *')).map(t=>t.textContent).join('|')`);
    check('GD_guard_toast_and_setting', toSetting && toastTxt.indexOf('至少添加 2 位') >= 0, 'setting=' + toSetting + ' toast=' + toastTxt.slice(0, 80));

    const errs = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR|LOG_ERROR/.test(l));
    check('R3_console_clean', errs.length === 0, errs.slice(0, 3).join(' | '));
    await api.shot('r3-final.png');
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
