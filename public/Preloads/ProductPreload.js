import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld('products', {
    createProduct: async (product)=>{
        return await ipcRenderer.invoke("products:createProduct", product);
    },
    updateProduct: async (product)=>{
        return await ipcRenderer.invoke("products:updateProduct", product);
    },
    deleteProduct: async (product)=>{
        return await ipcRenderer.invoke("products:deleteProduct", product);
    },
})