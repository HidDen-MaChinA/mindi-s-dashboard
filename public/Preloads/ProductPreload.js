const { contextBridge, ipcRenderer } =  require("electron");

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
    findAllProducts: async ()=>{
        return await ipcRenderer.invoke("products:findAllProducts");
    },
})