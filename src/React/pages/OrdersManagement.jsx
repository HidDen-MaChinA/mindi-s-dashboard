import DashBoardLayout from "../components/dashboard/layout";
import { useState, useReducer, useEffect, useContext } from "react";
import Modal from "../components/Modal";
import { CreateOrderForm } from "../components/dashboard/OrdersManagement/CreateOrderForm";
import { OrdersTable } from "../components/dashboard/OrdersManagement/OrdersTable";
import { OrdersTableHeader } from "../components/dashboard/OrdersManagement/OrdersTableHeader";
import { OrdersTableBody } from "../components/dashboard/OrdersManagement/OrdersTableBody";
import { OrderRow } from "../components/dashboard/OrdersManagement/OrderRow";

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.value };
    case "SET_STATUS":
      return { ...state, status: action.value };
    case "SET_PRODUCTS":
      return { ...state, products: action.value };
    case "SET_LOCATION":
      return { ...state, location: action.value };
    case "FLUSH":
      return initialOrderState;
    case "UPDATE_PRODUCT":
      const index = state.products.findIndex((product) => {
        return product.id === action.value.id;
      });
      if (index < 0) {
        return state;
      }
      state.products[index] = action.value;
      return { ...state };
  }
};

const initialOrderState = {
  id: "",
  name: "",
  status: 0,
  location: "",
  products: [
    {
      id: "",
      reference: "",
      type: "",
      price: 1,
      priceBags: [
        {
          color: {
            id: 1,
            name: "",
            colorFragments: []
          },
          productNumber: 1,
        },
      ],
    },
  ],
};

function checkPriceBag(priceBag) {
  return priceBag.productNumber === 0 ? null : priceBag;
}

function productToFormProduct(product) {
  const priceBags = product.colors.map((color) => {
    return {
      color: {
        id: color.id + "-" + product.reference + "-" + color.name,
        name: color.name,
        colorFragments: color.colorFragments,
      },
      productNumber: 0,
    };
  });
  const toReturn = {
    id: product.id,
    name: product.name,
    reference: product.reference,
    type: product.type,
    price: product.price,
    priceBags: priceBags,
  };
  return toReturn;
}

export default function OrdersManagement() {
  const [formOrderState, formOrderStateDispatch] = useReducer(
    reducer,
    initialOrderState
  );
  const [orders, setOrders] = useState([]);
  const [shouldReRender, setShouldReRender] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    window.dashboard.findAllProducts().then((res) => {
      const formProducts = res.map((each) => {
        return productToFormProduct(each);
      });
      formOrderStateDispatch({ type: "SET_PRODUCTS", value: formProducts });
    });
  }, [shouldReRender]);

  useEffect(() => {
    window.dashboard.findAllOrders().then((foundOrders)=>{
      setOrders(foundOrders)
    })
  }, [shouldReRender])

  const onSubmit = (e) => {
    e.preventDefault();
    const filteredProducts = formOrderState.products.filter((product) => {
      const anyindex = product.priceBags.findIndex((each) => {
        return checkPriceBag(each) != null;
      });
      return anyindex >= 0;
    });
    console.log(filteredProducts)
    const arrangedProducts = filteredProducts.map((product) => {
      const filteredPriceBags = product.priceBags.filter((each) => {
        return checkPriceBag(each) != null;
      });
      product.priceBags = filteredPriceBags;
      return product;
    });
    window.dashboard.createOrder({
      location: formOrderState.location,
      name: formOrderState.name,
      status: parseInt(formOrderState.status),
      products: arrangedProducts
    }).finally(()=>{
      formOrderStateDispatch({type:"FLUSH"})
      setShouldReRender([]);
    });
  };
  return (
    <DashBoardLayout focused={"Orders"}>
      <div className="p-3 flex flex-col gap-3">
        <div className="flex relative items-center justify-between">
          <div className="flex bg-blue-500 p-2 gap-2 rounded-xl  items-center">
            <div className="text-white">Search : </div>
            <input
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              type="text"
              className="border px-3 py-1 rounded-xl shadow-md text-black"
              placeholder="Order name..."
            />
          </div>
          <Modal button={<CreateOrderButton>Create</CreateOrderButton>}>
            <CreateOrderForm
              onSubmit={onSubmit}
              formOrderState={formOrderState}
              formOrderStateDispatch={formOrderStateDispatch}
            />
          </Modal>
        </div>
        <div className="p-3 w-full rounded-lg border">
          <OrdersTable>
            <OrdersTableHeader>
              <th className="text-left">Name & Location</th>
              <th>Total</th>
              <th>Product Number</th>
              <th>Status</th>
              <th>Actions</th>
            </OrdersTableHeader>
            <OrdersTableBody>
              {orders
                .filter((order) => {
                  if (search.length === 0) {
                    return true;
                  }
                  return order.name.match(search);
                })
                .map((order) => {
                  return (
                    <OrderRow
                      setShouldReRender={setShouldReRender}
                      key={"table-orders-" + order.id}
                      order={order}
                    />
                  );
                })}
            </OrdersTableBody>
          </OrdersTable>
          {orders.length === 0 && (
            <div className="text-center p-3 text-gray-500 w-full">
              There are no order to manage
            </div>
          )}
        </div>
      </div>
    </DashBoardLayout>
  );
}

function CreateOrderButton(props){
  return (
    <button {...props} className="duration-[500ms] py-2 px-3 hover:brightness-90 rounded-lg bg-blue-500 text-white" />
  )
}
