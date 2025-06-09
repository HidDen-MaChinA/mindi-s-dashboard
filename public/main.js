const electron = require('electron');
const app = electron.app;
const BrowserWindow = electron.BrowserWindow;
const path = require('path');
const url = require('url');
const { ProductHandlers } = require('./handlers/productHandlers');
const { DashboardHandlers } = require('./Handlers/DashboardHandlers');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
          preload: path.join(__dirname, 'preloads/DashboardPreload.js')
        }
    });

    mainWindow.loadURL('http://localhost:3000'); // Load your React app
    const dashboardHandlers= new DashboardHandlers();
    dashboardHandlers.promptCUProductHandlers();
    dashboardHandlers.findAllProductHandler();
    // mainWindow.webContents.openDevTools(); // Optional: Enable DevTools

    mainWindow.on('closed', function() {
        mainWindow = null;
    });
}

app.on('ready', createWindow);

app.on('window-all-closed', function() {
  if (process.platform !== 'darwin') { // Not macOS
    app.quit();
  }
});

app.on('activate', function() {
  if (mainWindow === null) {
    createWindow();
  }
});