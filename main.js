const { app, BrowserWindow, screen, ipcMain } = require('electron');
const path = require('path');

let windows = [];

function createWindow(display) {
  const win = new BrowserWindow({
    fullscreen: true,
    frame: false,
    x: display.bounds.x,
    y: display.bounds.y,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
  windows.push(win);

  win.on('closed', () => {
    const index = windows.indexOf(win);
    if (index > -1) windows.splice(index, 1);
  });

  return win;
}

function createAllWindows() {
  const displays = screen.getAllDisplays();
  displays.forEach(display => {
    createWindow(display);
  });
}

app.whenReady().then(() => {
  createAllWindows();
});

app.on('window-all-closed', () => {
  app.quit();
});

ipcMain.on('quit-all', () => {
  windows.forEach(win => {
    if (!win.isDestroyed()) {
      win.close();
    }
  });
});
