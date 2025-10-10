import electron, { BrowserWindow } from 'electron';
const app = electron.app;
import path from 'path';
import url from 'url';
import { ProductHandlers } from './Handlers/ProductHandlers';
import { OrderHandlers } from './Handlers/OrderHandlers';

let mainWindow : BrowserWindow | null;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
          preload: path.join(__dirname, 'Preloads.js')
        }
    });

    mainWindow.loadURL('http://localhost:3000'); // Load your React app
    // mainWindow.loadFile('./build/index.html');
    const productHandlers = new ProductHandlers();
    const orderHandlers = new OrderHandlers();
    productHandlers.createProductHandler();
    productHandlers.updateProductHandler();
    productHandlers.findAllProductHandler();
    productHandlers.loadImage();
    orderHandlers.crupdateOrderHandler();
    orderHandlers.findAllOrdersHandler();
    orderHandlers.deleteOrderHandler();
    orderHandlers.findOrderById();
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