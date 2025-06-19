import { ipcMain } from "electron";
import { JsonModel } from "../JsonDataPersistance/JsonModel";
import { Product } from "../../@types/Electron/Product";

export class ProductHandlers {
  public createProductHandler = () => {
    ipcMain.handle("products:createProduct", (event, product) => {
      const jsonModel = new JsonModel<Product>("products");
      return jsonModel.crupdate(product);
    });
  };
  public updateProductHandler = () => {
    ipcMain.handle("products:updateProduct", (event, product) => {
      const jsonModel = new JsonModel<Product>("products");
      return jsonModel.crupdate(product);
    });
  };
    public deleteProductHandler = () => {
      ipcMain.handle("products:deleteProduct", (event, product) => {
        const jsonModel = new JsonModel<Product>("products");
        return jsonModel.delete(product);
      });
    };
    public findAllProductHandler = () => {
      ipcMain.handle("products:findAllProducts", (event) => {
        const jsonModel = new JsonModel<Product>("products");
        return jsonModel.findAll();
      });
    };
}
