import DashBoardLayout from "../components/dashboard/layout";
import { useState, useReducer, useEffect, useContext } from "react";
import OrderProduct from "../components/dashboard/OrdersManagement/OrderProduct";
import Modal from "../components/Modal";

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
  status: 0,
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
    console.log(filteredProducts)
    const arrangedProducts = filteredProducts.map((product) => {
      const filteredPriceBags = product.priceBags.filter((each) => {
        return checkPriceBag(each) != null;
      });
      product.priceBags = filteredPriceBags;
      return product;
    });
    console.log(arrangedProducts)
    window.dashboard.createOrder({
      name: formOrderState.name,
      status: parseInt(formOrderState.status),
      products: arrangedProducts,
    });
  };
  return (
    <DashBoardLayout focused={"Orders"}>
      <Modal button={
        <CreateOrderButton>
          Create
        </CreateOrderButton>
      }>
        <CreateOrderForm onSubmit={onSubmit} formOrderState={formOrderState} formOrderStateDispatch={formOrderStateDispatch}/>        
      </Modal>
    </DashBoardLayout>
  );
}

function CreateOrderButton(props){
  return (
    <button {...props} className="duration-[500ms] py-2 px-3 hover:brightness-90 rounded-lg bg-blue-500 text-white" />
  )
}

function CreateOrderForm(props) {
  const {onSubmit, formOrderState, formOrderStateDispatch} = props;
  const statues = [
    {
      label: "Prod",
      value: 0,
    },
    {
      label: "To Deliver",
      value: 1,
    },
    {
      label: "Delivered",
      value: 2,
    },
    {
      label: "Canceled",
      value: 3,
    },
  ];
  return (
    <div className="flex gap-3">
      <form className="flex flex-col justify-between" onSubmit={onSubmit}>
        <div>
         <CreateOrderInput
          label={"name"}
          onChange={(e) => {
            formOrderStateDispatch({
              type: "SET_NAME",
              value: e.target.value,
            });
          }}
        />
        <div>
          <div>Status</div>
          {
            statues.map((status)=>{
              return (
                <div key={"status-" + status.label}>
                  <input
                    defaultChecked={status.value === 0}
                    type="radio"
                    name="status"
                    value={status.value}
                    onChange={(e) => {
                      formOrderStateDispatch({
                        type: "SET_STATUS",
                        value: e.target.value,
                      });
                    }}
                  />
                  <span className="px-2">{status.label}</span>
                </div>
              );
            })
          }
        </div>
         
        </div>
        <button className="px-6 text-white mt-2 w-full py-2 rounded-xl bg-blue-600">save</button>
      </form>
      <div className="overflow-y-auto flex flex-col gap-2 h-[300px]">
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
    <div className="">
      <div>{label}</div>
      <input className="px-3 py-1 shadow-sm rounded-xl border w-[200px]" type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}
