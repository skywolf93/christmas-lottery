const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('lottery', {
  loadState: () => ipcRenderer.invoke('state:load'),
  saveState: (data) => ipcRenderer.invoke('state:save', data),
  minimize: () => ipcRenderer.send('win:minimize'),
  toggleMaximize: () => ipcRenderer.send('win:toggle-maximize'),
  close: () => ipcRenderer.send('win:close'),
  setFullscreen: (flag) => ipcRenderer.send('win:set-fullscreen', flag),
  getVersion: () => ipcRenderer.invoke('app:version'),
  setLang: (lang) => ipcRenderer.send('app:set-lang', String(lang)),
  frameHealth: (event, info) => ipcRenderer.send('frame-health', { event: String(event), info: info || null })
});
