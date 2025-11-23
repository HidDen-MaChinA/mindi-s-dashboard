import { CreateOrder, Order, OrderProduct, PriceBag } from '@electron-types/Order';
import { ipcMain } from "electron";
import { JsonModel } from "../JsonDataPersistance/JsonModel";
import { Product } from '@electron-types/Product';

export class OrderHandlers {
  public findAllOrdersHandler (){
      ipcMain.handle("orders:findAllOrders",async (event) => {
        const orders = new JsonModel<Order>("orders");
        return orders.findAll();
      });
  }
  
  public findOrderById (){
    ipcMain.handle("orders:findById", async (event, orderId: string) => {
      const orders = new JsonModel<Order>("orders");
      return await orders.findById(orderId);
    })
  }
  
  public deleteOrderHandler = () => {
    ipcMain.handle("orders:deleteOrder", async (event, order: Order)=>{
      const orders = new JsonModel<Order>("orders")
      return orders.delete(order);
    })
  }

  public crupdateOrderHandler = () => {
      ipcMain.handle("orders:createOrder", async (event, order: Order) => {
        const orders = new JsonModel<Order>("orders");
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
                  priceBag.color.name === color.name
                ) {
                  priceBags.push({
                    color: color,
                    productNumber: priceBag.productNumber,
                  });
                }
              });
            });
            return {
              id: foundProduct.id,
              name: foundProduct.name,
              image: foundProduct.image,
              reference: foundProduct.name,
              type: foundProduct.type,
              price: foundProduct.price,
              priceBags: priceBags,
            };
          });

          orders.crupdate({
            id: order.id,
            name: order.name,
            status: order.status,
            price: computeOrderTotal(order.products),
            location: order.location,
            products: formatedFoundProducts,
          });
        });
      });
    };
}


function computeOrderTotal(products: OrderProduct[]) : number{
  const productsTotalPrices = products.map((product)=>{
      const price = product.price;
      const totalProductNumber = product.priceBags.map(priceBag=>priceBag.productNumber).reduce((a,b)=>a+ b)
      return price * totalProductNumber;
  })
  const total = productsTotalPrices.reduce((a,b)=>a+b);
  return total;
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
