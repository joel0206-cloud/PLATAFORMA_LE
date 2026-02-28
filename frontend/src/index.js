// Importamos los módulos principales de Electron
const { app, BrowserWindow } = require('electron');
const path = require('node:path');
const { spawn } = require("child_process");

if (require('electron-squirrel-startup')) {
  app.quit();
}

let backendProcess;


const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // Abrir Login por defecto
  mainWindow.loadFile(path.join(__dirname, 'Login.html'));
  mainWindow.webContents.openDevTools();

  if (!backendProcess) {
    backendProcess = spawn(nodePath, ['server.js'], {
      cwd: path.join(__dirname, '../backend'),
      stdio: 'pipe'
    });

    backendProcess.stdout.on('data', (data) => {
      console.log(`Backend: ${data}`);
    });

    backendProcess.stderr.on('data', (data) => {
      console.error(`Backend error: ${data}`);
    });

    backendProcess.on('close', (code) => {
      console.log(`Backend process exited with code ${code}`);
      backendProcess = null;
    });
  }
};

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});