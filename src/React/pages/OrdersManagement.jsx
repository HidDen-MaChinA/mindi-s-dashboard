import DashBoardLayout from "../components/dashboard/layout";
import { useState, useReducer, useEffect } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.value };
    case "SET_STATUS":
      return { ...state, status: action.value };
    case "SET_PRODUCTS":
      return { ...state, products: action.value };
    case "UPDATE_PRODUCT":
      const index = state.products.findIndex((product)=>{
            return product.id === action.value.id
      })
      if(index<0){
        return state;
      }
      state.products[index] = action.value;
      return {...state}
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

function checkPriceBag(priceBag){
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
      console.log(formProducts);
      formOrderStateDispatch({type: "SET_PRODUCTS", value: formProducts})
    });
  }, []);
  const onSubmit = (e) => {
    e.preventDefault()
    const filteredProducts = formOrderState.products.filter((product)=>{
        const anyindex = product.priceBags.findIndex((each)=>{
            return checkPriceBag(each) != null;
        })
        return anyindex >= 0;
    })
    const arrangedProducts = filteredProducts.map((product)=>{
        const filteredPriceBags = product.priceBags.filter((each)=>{
            return checkPriceBag(each) != null;
        })
        product.priceBags = filteredPriceBags;
        return product;
    })
      console.log(arrangedProducts)
      window.dashboard.createOrder({
        name: formOrderState.name,
        status: formOrderState.status,
        products: arrangedProducts
      });
  };
  return (
    <DashBoardLayout focused={"Orders"}>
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
                type: "SET_NAME",
                value: e.target.value,
              });
            }}
          >
            <option value="1">Prod</option>
            <option value="2">To deliver</option>
            <option value="3">Delivered And Payed</option>
          </select>
            <button>save</button>
        </form>
        <div>
          {formOrderState.products.map((product) => {
            return (
              <Product
                formOrderStateDispatch={formOrderStateDispatch}
                key={product.id}
                product={product}
              />
            );
          })}
        </div>
      </div>
    </DashBoardLayout>
  );
}

function Product(props) {
  const { product, formOrderStateDispatch } = props;
  return (
    <div>
      <div>{product.reference}</div>
      <div>{product.type}</div>
      <ColorsChoice formOrderStateDispatch={formOrderStateDispatch} product={product} />
      <hr />
    </div>
  );
}

function ColorsChoice(props) {
  const { product, formOrderStateDispatch } = props;
    const [priceBags, setPriceBags] = useState(product.priceBags);
 useEffect(()=>{
    formOrderStateDispatch({type: "UPDATE_PRODUCT", value: {...product, priceBags: priceBags}})
 }, [priceBags])
  return (
    <div>
      {priceBags.map((priceBag) => {
        return (
          <div key={priceBag.id}>
            <span>{priceBag.color}</span>
            <PriceBagColorRadioInput
            setPriceBags={setPriceBags}
              key={priceBag.id + "pricebag" + priceBag.color}
              priceBag={priceBag}
              product={product}
            />
          </div>
        );
      })}
    </div>
  );
}

function PriceBagColorRadioInput(props) {
  const { product, priceBag, setPriceBags} = props;
  const [selected, setSelected] = useState();
  const [counter, setCounter] = useState(0);
  const value =  priceBag.colorId;
    useEffect(()=>{
        setPriceBags((state)=>{
            const index = state.findIndex((each)=>{
                return each.colorId === selected
            })
            console.log(state)
            if(index<0){
                return state
            }
            const newState = [...state];
            newState[index].productNumber = counter;
            return newState;
        })
    }, [counter])
  return (
    <span>
      <input
        type="radio"
        {...{ ...props, product: undefined, priceBag: undefined }}
        onChange={()=>{
            setSelected(value);
        }}
        name={product.reference}
        value={value}
        id=""
      />
      <div>
        {selected === value && (
          <div>
            <button
              onClick={() => {
                setCounter((state) => {
                  if (state + 1 > 99) {
                    return 99;
                  }
                  return state + 1;
                });
              }}
            >
              Add
            </button>
            <span>{counter}</span>
            <button
              onClick={() => {
                setCounter((state) => {
                  if (state - 1 < 0) {
                    return 0;
                  }
                  return state - 1;
                });
              }}
            >
              remove
            </button>
          </div>
        )}
      </div>
    </span>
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
