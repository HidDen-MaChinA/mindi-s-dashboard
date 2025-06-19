import { CreateOrder, Order, PriceBag } from '@electron-types/Order';
import { ipcMain } from "electron";
import { JsonModel } from "../JsonDataPersistance/JsonModel";
import { Product } from '@electron-types/Product';

export class OrderHandlers {
  public findAllOrdersHandler (){
      ipcMain.handle("orders:findAllOrders", (event) => {
        const orders = new JsonModel("orders");
        return orders.findAll();
      });
  }

  public crupdateOrderHandler = () => {
      ipcMain.handle("orders:createOrder", async (event, order: Order) => {
        const orders = new JsonModel<CreateOrder>("orders");
        const products = new JsonModel<Product>("products");
        if (order.id) {
          const foundorder = await orders.findById(order.id);
          !foundorder &&
            (() => {
              throw new Error("id not found");
            })();
        }
        const productsAttached = products.findByIds(order.products.map((product)=>product.id));
        productsAttached.then((foundProducts) => {
          const formatedFoundProducts = foundProducts.map((foundProduct) => {
            const index = order.products.findIndex(
              (product) => product.id === foundProduct.id
            );
            const priceBags: PriceBag[] = [];
            order.products[index].priceBags.forEach((priceBag) => {
              foundProduct.colors.forEach((color) => {
                if (
                  priceBag.color === color.name
                ) {
                  priceBags.push({
                    color: color.name,
                    colorId: color.id,
                    productNumber: priceBag.productNumber,
                  });
                }
              });
            });
            return {
              id: foundProduct.id,
              reference: foundProduct.reference,
              type: foundProduct.type,
              price: foundProduct.price,
              priceBags: priceBags,
            };
          });

          orders.crupdate({
            id: order.id,
            name: order.name,
            status: order.status,
            products: formatedFoundProducts,
          });
        });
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
