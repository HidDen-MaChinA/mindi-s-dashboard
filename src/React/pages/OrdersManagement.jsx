import DashBoardLayout from "../components/dashboard/layout";
import { useState, useReducer, useEffect, useContext } from "react";
import OrderProduct from "../components/dashboard/OrdersManagement/OrderProduct";

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.value };
    case "SET_STATUS":
      return { ...state, status: action.value };
    case "SET_PRODUCTS":
      return { ...state, products: action.value };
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
  status: "",
  products: [
    {
      id: "",
      reference: "",
      type: "",
      price: 1,
      priceBags: [
        {
          color: "color name",
          colorId: "colorId",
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
      color: color.name,
      colorId: color.id + "-" + product.reference + "-" + color.name,
      colorFragments: color.colorFragments,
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

  useEffect(() => {
    window.dashboard.findAllProducts().then((res) => {
      const formProducts = res.map((each) => {
        return productToFormProduct(each);
      });
      formOrderStateDispatch({ type: "SET_PRODUCTS", value: formProducts });
    });
  }, []);
  const onSubmit = (e) => {
    e.preventDefault();
    const filteredProducts = formOrderState.products.filter((product) => {
      const anyindex = product.priceBags.findIndex((each) => {
        return checkPriceBag(each) != null;
      });
      return anyindex >= 0;
    });
    const arrangedProducts = filteredProducts.map((product) => {
      const filteredPriceBags = product.priceBags.filter((each) => {
        return checkPriceBag(each) != null;
      });
      product.priceBags = filteredPriceBags;
      return product;
    });
    window.dashboard.createOrder({
      name: formOrderState.name,
      status: parseInt(formOrderState.status),
      products: arrangedProducts,
    });
  };
  return (
    <DashBoardLayout focused={"Orders"}>
      <CreateOrderForm onSubmit={onSubmit} formOrderState={formOrderState} formOrderStateDispatch={formOrderStateDispatch}/>        
    </DashBoardLayout>
  );
}

function CreateOrderForm(props) {
  const {onSubmit, formOrderState, formOrderStateDispatch} = props;
  return (
    <div>
      <form onSubmit={onSubmit}>
        <CreateOrderInput
          label={"name"}
          onChange={(e) => {
            formOrderStateDispatch({
              type: "SET_NAME",
              value: e.target.value,
            });
          }}
        />
        <select
          name=""
          id=""
          onChange={(e) => {
            formOrderStateDispatch({
              type: "SET_STATUS",
              value: e.target.value,
            });
          }}
        >
          <option value="0">Prod</option>
          <option value="1">To deliver</option>
          <option value="2">Delivered And Payed</option>
        </select>
        <button>save</button>
      </form>
      <div>
        {formOrderState.products.map((product) => {
          return (
            <OrderProduct
              formOrderStateDispatch={formOrderStateDispatch}
              key={product.id}
              product={product}
            />
          );
        })}
      </div>
    </div>
  );
}

function CreateOrderInput(props) {
  const { label } = props;
  return (
    <div>
      <span>{label}</span>
      <input type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}
