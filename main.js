const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

const STATE_FILE = () => path.join(app.getPath('userData'), 'lottery-state.json');

let win = null;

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
    title: '圣诞抽奖 · Christmas Lucky Draw',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.on('closed', () => {
    win = null;
  });
}

ipcMain.handle('state:load', () => {
  try {
    const data = JSON.parse(fs.readFileSync(STATE_FILE(), 'utf8'));
    // Only accept plain objects; corrupted or wrong-shape payloads fall back to fresh state.
    return (data && typeof data === 'object' && !Array.isArray(data)) ? data : null;
  } catch {
    return null;
  }
});

ipcMain.handle('state:save', (_event, data) => {
  try {
    const file = STATE_FILE();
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
  try {
    const line = JSON.stringify(Object.assign({ t: new Date().toISOString() }, payload || {})) + '\n';
    fs.appendFileSync(path.join(app.getPath('userData'), 'frame-health.log'), line);
  } catch { /* watchdog 自身绝不抛错 */ }
});
