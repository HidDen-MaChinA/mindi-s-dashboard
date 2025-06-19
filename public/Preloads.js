const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld('dashboard', {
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
    createOrder: async (order) => {
      return await ipcRenderer.invoke("orders:createOrder", order);
    },
    updateOrder: async (order) => {
      return await ipcRenderer.invoke("orders:updateOrder", order);
    },
    deleteOrder: async (order) => {
      return await ipcRenderer.invoke("orders:deleteOrder", order);
    },
    findAllOrders: async () => {
      return await ipcRenderer.invoke("orders:findAllOrders");
    }
})