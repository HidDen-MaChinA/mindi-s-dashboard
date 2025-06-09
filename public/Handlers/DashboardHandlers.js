import { ipcMain } from "electron";
import { WindowsManager } from "../WindowsManager.js";
import { ProductWindow } from "../Windows/ProductWindow.js";

export function DashboardHandlers(){
    this.manager = new WindowsManager();
    this.promptCUProductHandlers = ()=>{
        const productWindow = new ProductWindow("window-product");
        ipcMain.handle("dashboard:open:CUProduct", (event) => {
            this.manager.createWindow(productWindow);
        });
    }
    this.findAllProductHandler = ()=>{
        ipcMain.handle("dashboard:findAllProducts", (event) => {
            return [];
        });
    }
}