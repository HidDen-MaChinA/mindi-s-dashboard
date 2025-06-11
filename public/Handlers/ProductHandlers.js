import { ipcMain } from "electron";
import { JsonModel } from "../JsonDataPersistance/JsonModel.js";

export function ProductHandlers() {
  this.createProductHandler = () => {
    ipcMain.handle("products:createProduct", (event, product) => {
      const jsonModel = new JsonModel("products");
      return jsonModel.crupdate(product);
    });
  };
  this.updateProductHandler = () => {
    ipcMain.handle("products:updateProduct", (event, product) => {
      const jsonModel = new JsonModel("products");
      return jsonModel.crupdate(product);
    });
    this.deleteProductHandler = () => {
      ipcMain.handle("products:deleteProduct", (event, product) => {
        const jsonModel = new JsonModel("products");
        return jsonModel.delete(product);
      });
    };
    this.findAllProductHandler = () => {
      ipcMain.handle("products:findAllProducts", (event) => {
        const jsonModel = new JsonModel("products");
        return jsonModel.findAll();
      });
    };
  };
}
