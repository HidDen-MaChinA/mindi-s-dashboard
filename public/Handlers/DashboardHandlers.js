import { ipcMain } from "electron";
import { WindowsManager } from "../WindowsManager.js";

export function DashboardHandlers(){
    this.manager = new WindowsManager();
    this.promptCUProductHandlers = ()=>{
        ipcMain.handle("dashboard:open:CUProduct", (event) => {
        });
    }
}