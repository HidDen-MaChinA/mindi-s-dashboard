import { BrowserWindow } from 'electron';
import { join,dirname } from 'path';
import { ProductHandlers } from '../Handlers/ProductHandlers.js';

export function ProductWindow(windowId) {
    this.windowId = windowId;
    this.getWindowId = ()=>{
        return this.windowId;
    }
    this.create = ()=>{
        let mainWindow = new BrowserWindow({
            modal: true,
            width: 800,
            height: 600,
            webPreferences: {
              preload: join(dirname(), '../Preloads/ProductPreload.js')
            }
        });

        mainWindow.loadURL('http://localhost:3000/CUProduct'); // Load your React app
        const productHandlers = new ProductHandlers();
        productHandlers.enableAll();
        // mainWindow.webContents.openDevTools(); // Optional: Enable DevTools

        mainWindow.on('closed', function() {
            mainWindow = null;
        });
        return mainWindow;
    }
}

