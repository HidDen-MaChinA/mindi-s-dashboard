import { ipcMain } from "electron";

export function ProductHandlers() {
  this.temporaryDatabaseData = [];
  this.createProductHandler = () => {
    ipcMain.handle("products:createProduct", (event, product) => {
      this.temporaryDatabaseData.push(product);
    });
  };
  this.updateProductHandler = () => {
    ipcMain.handle("products:updateProduct", (event, product) => {
      const index = this.temporaryDatabaseData.findIndex(
        (data) => data.id === product.id
      );
      if (index < 0) {
        return 0;
      }
      this.temporaryDatabaseData[index] = product;
      return 1;
    });
  };
  this.deleteProductHandler = () => {
    ipcMain.handle("products:deleteProduct", (event, product) => {
      const index = this.temporaryDatabaseData.findIndex(
        (data) => data.id === product.id
      );
      if (index < 0) {
        return 0;
      }
      this.temporaryDatabaseData.splice(index, 1);
      return 1;
    });
  };
  this.findAllProductHandler = () => {
    ipcMain.handle("products:findAll", (event, product) => {
      return this.temporaryDatabaseData;
    });
  };
  this.enableAll = () => {
    this.createProductHandler();
    this.updateProductHandler();
    this.deleteProductHandler();
    this.findAllProductHandler();
  };
}
