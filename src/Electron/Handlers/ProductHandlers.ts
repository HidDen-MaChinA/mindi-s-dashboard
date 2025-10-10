import { FileHandler } from './../utils/FileHandler';
import { ipcMain } from "electron";
import { JsonModel } from "../JsonDataPersistance/JsonModel";
import { Product, ProductSaved } from "../../@types/Electron/Product";
import { loadImage, loadImageAsBase64 } from '../utils/ProductImageLoader';

export class ProductHandlers {
  public createProductHandler = () => {
    ipcMain.handle("products:createProduct", async (event, product: Product) => {
      const jsonModel = new JsonModel<ProductSaved>("products");
      const fileHandler = new FileHandler();
      if(!product.image){
        return jsonModel.crupdate({...product, image: ""})
      }
      return fileHandler.saveFile("jpg", product.image).then((fileName)=>{
        const toSave: ProductSaved = {...product, image: fileName}
        return jsonModel.crupdate(toSave)
      });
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
        const jsonModel = new JsonModel<ProductSaved>("products");
        return jsonModel.findAll()
      });
    };
    public loadImage = ()=>{
      ipcMain.handle("product:loadImage", async (event, product: ProductSaved)=> {
        return await loadImageAsBase64(product);
      })
    }
    public checkProductsStatus = ()=>{
      ipcMain.handle("products:checkProductsStatus", async (event, products_id: string[])=> {
        //check if the products_ids are found in the remote server database then return all the found products
      })
    }
}
