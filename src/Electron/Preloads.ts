import { CreateOrder } from "@electron-types/Order";
import { Product, ProductSaved } from "@electron-types/Product";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld('dashboard', {
    createProduct: async (product: Product)=>{
        return await ipcRenderer.invoke("products:createProduct", product);
    },
    updateProduct: async (product: Product)=>{
        return await ipcRenderer.invoke("products:updateProduct", product);
    },
    deleteProduct: async (product: Product)=>{
        return await ipcRenderer.invoke("products:deleteProduct", product);
    },
    findAllProducts: async ()=>{
        return await ipcRenderer.invoke("products:findAllProducts");
    },
    createOrder: async (order: CreateOrder) => {
      return await ipcRenderer.invoke("orders:createOrder", order);
    },
    updateOrder: async (order: CreateOrder) => {
      return await ipcRenderer.invoke("orders:updateOrder", order);
    },
    deleteOrder: async (order: CreateOrder) => {
      return await ipcRenderer.invoke("orders:deleteOrder", order);
    },
    findAllOrders: async () => {
      return await ipcRenderer.invoke("orders:findAllOrders");
    },
    findOrderById: async (id: string) => {
      return await ipcRenderer.invoke("orders:findById", id);
    },
    loadImageAsBase64: async (product: ProductSaved) => {
      return await ipcRenderer.invoke("product:loadImage", product);
    }
})
