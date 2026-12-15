const { app, BrowserWindow, ipcMain, Menu, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const STATE_FILE = () => path.join(app.getPath('userData'), 'lottery-state.json');

/* 审计第二轮（2026-12-15）：frame-health 日志统一写入——超 1MB 保留尾部 512KB（丢弃残缺首行），绝不抛错 */
function healthWrite(obj) {
  try {
    const f = path.join(app.getPath('userData'), 'frame-health.log');
    try {
      const sz = fs.statSync(f).size;
      if (sz > 1048576) {
        const fd = fs.openSync(f, 'r');
        try {
          const len = Math.min(sz, 524288);
          const buf = Buffer.alloc(len);
          fs.readSync(fd, buf, 0, len, Math.max(0, sz - len));
          const txt = buf.toString('utf8');
          const nl = txt.indexOf('\n');
          fs.writeFileSync(f, nl >= 0 ? txt.slice(nl + 1) : '');
        } finally { fs.closeSync(fd); }
      }
    } catch { /* 文件尚不存在，属正常 */ }
    fs.appendFileSync(f, JSON.stringify(obj) + '\n');
  } catch { /* watchdog 自身绝不抛错 */ }
}

let win = null;
let uiLang = null; // renderer 上报的界面语言（'zh'/'en'），原生对话框按此取词

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 960,
    minHeight: 620,
    frame: false,
    show: false,
    backgroundColor: '#0a1128',
    title: (app.getLocale().toLowerCase().indexOf('zh') === 0 ? '圣诞抽奖' : 'Christmas Lucky Draw'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  // 审计加固（2026-12-14 P3）：拒绝开新窗与外部导航——单页本地应用无需外链
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event) => { event.preventDefault(); });
  // 审计第二轮（2026-12-15）：崩溃恢复封顶——确定性崩溃不得形成无限重载循环（30s 窗内 ≤3 次）
  let goneCount = 0, goneWindowStart = Date.now();
  win.webContents.on('render-process-gone', (_e, details) => {
    const now = Date.now();
    if (now - goneWindowStart > 30000) { goneWindowStart = now; goneCount = 0; }
    goneCount++;
    healthWrite({ t: new Date().toISOString(), event: 'render-process-gone', reason: details && details.reason, goneCount: goneCount });
    if (goneCount > 3) return; // 封顶：停止重载避免死循环，现场留日志
    if (win && !win.isDestroyed()) win.reload();
  });
  // 审计第二轮：页面加载失败——限次重试 2 次；封顶后原生对话框回退，不再静默白屏
  let failLoadRetries = 0, failLoadShown = false;
  win.webContents.on('did-fail-load', (_e, code, desc, _url, isMainFrame) => {
    if (!isMainFrame) return;
    healthWrite({ t: new Date().toISOString(), event: 'did-fail-load', code: code, desc: desc, retries: failLoadRetries });
    if (failLoadRetries < 2) {
      failLoadRetries++;
      setTimeout(() => { if (win && !win.isDestroyed()) win.loadFile(path.join(__dirname, 'renderer', 'index.html')); }, 800 * failLoadRetries);
      return;
    }
    if (!failLoadShown) {
      failLoadShown = true;
      const zh = uiLang ? uiLang === 'zh' : app.getLocale().toLowerCase().indexOf('zh') === 0;
      try {
        dialog.showErrorBox(
          zh ? '圣诞抽奖' : 'Christmas Lucky Draw',
          zh ? '页面加载失败（安装文件可能损坏）：' + desc : 'Page load failed (installer may be corrupted): ' + desc
        );
      } catch { /* 对话框失败忽略 */ }
    }
  });
  win.on('closed', () => {
    win = null;
  });
}

ipcMain.handle('state:load', () => {
  const file = STATE_FILE();
  let data = null;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    data = null;
  }
  // Only accept plain objects; corrupted or wrong-shape payloads fall back to fresh state.
  if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  // 审计第二轮：损坏/错形时先留现场再开新状态，避免旧数据静默丢失
  try {
    if (fs.existsSync(file)) fs.renameSync(file, file + '.corrupt-' + Date.now());
  } catch { /* 留证失败忽略 */ }
  return null;
});

ipcMain.handle('state:save', (_event, data) => {
  try {
    const file = STATE_FILE();
    // 审计第二轮：覆盖前留一份 .bak 保险（防错误内容保存毁掉好状态）
    try { if (fs.existsSync(file)) fs.copyFileSync(file, file + '.bak'); } catch { /* 备份失败忽略 */ }
    const tmp = file + '.tmp';
    // Atomic write: tmp + rename. A crash mid-write can no longer truncate the state file.
    fs.writeFileSync(tmp, JSON.stringify(data));
    fs.renameSync(tmp, file);
    return true;
  } catch {
    return false;
  }
});

ipcMain.handle('app:version', () => app.getVersion());

ipcMain.on('app:set-lang', (_event, l) => {
  uiLang = (l === 'zh' || l === 'en') ? l : null;
});

ipcMain.on('win:minimize', () => {
  if (win) win.minimize();
});

ipcMain.on('win:toggle-maximize', () => {
  if (!win) return;
  if (win.isMaximized()) win.unmaximize();
  else win.maximize();
});

ipcMain.on('win:close', () => {
  if (win) win.close();
});

ipcMain.on('win:set-fullscreen', (_event, flag) => {
  if (win) win.setFullScreen(Boolean(flag));
});

/* 帧健康 watchdog 日志：renderer 检测到冻结/低帧率时写入 userData/frame-health.log */
ipcMain.on('frame-health', (_event, payload) => {
  healthWrite(Object.assign({ t: new Date().toISOString() }, payload || {}));
});
