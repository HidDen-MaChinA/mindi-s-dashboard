import { ipcMain } from "electron";
import { JsonModel } from "../JsonDataPersistance/JsonModel.js";

export function OrderHandlers() {
  this.findAllOrdersHandler = ()=>{
    ipcMain.handle("orders:findAllOrders", (event, order) => {
      const orders = new JsonModel("orders");
      return orders.findAll();
    });
  }

  this.crupdateOrderHandler = () => {
    ipcMain.handle("orders:createOrder", async (event, order) => {
      const orders = new JsonModel("orders");
      const products = new JsonModel("products");
      if(order.id){
        const foundorder = await orders.findById(order.id);   
        !foundorder && (()=>{throw new Error("id not found")})();
      }
      const productsAttached = products.findByIds(order.products);
      productsAttached.then((foundProducts)=>{
        const formatedFoundProducts = foundProducts.map((foundProduct)=>{
          const index = order.products.findIndex((product)=>product.id === foundProduct.id);
          const priceBags = []
            order[index].priceBags.forEach((priceBag) => {
              foundProduct.colors.forEach((color) => {
                if(priceBag.color === color.name && priceBag.colorId === color.id){
                  priceBags.push({
                    color: color.name,
                    colorId: color.id,
                    productNumber: priceBag.productNumber
                  });
                }
              });
            });
          return {
            id: foundProduct.id,
            name: foundProduct.name,
            reference: foundProduct.reference,
            type: foundProduct.type, 
            price: foundProduct.price,
            priceBag: priceBags
          }
        })

        orders.crupdate({
          id: order.id,
          name: order.name,
          status: order.status,
          products: foundProducts
        });
      })

    });
  };
}

// Order schema 
// const order = {
//   id: "",
//   name: "",
//   status: "",
//   price: "calculated",
//   products: [
//     {
//       id: "",
//       name: "",
//       reference: "",
//       type: "", 
//       price: 1,
//       priceBags: [{
//         color: "color name",
//         colorId: "colorId",
//         productNumber:1
//       }]
//     }
//   ]
// }
