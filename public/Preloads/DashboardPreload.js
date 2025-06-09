const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld('dashboard', {
    promptCUProduct: async ()=>{
        return await ipcRenderer.invoke("dashboard:open:CUProduct");
    },
    getAllProducts: async ()=>{
        return await ipcRenderer.invoke("dashboard:findAllProducts");
    },
})

