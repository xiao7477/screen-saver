const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  quitAll: () => ipcRenderer.send('quit-all')
});
