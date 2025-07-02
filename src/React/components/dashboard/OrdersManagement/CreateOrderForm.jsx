import { useEffect, useState } from "react";
import OrderProduct from "./OrderProduct";


function ComputedTotal(props){
    const {formOrderState} = props
    const {products} = formOrderState
    const [value, setValue] = useState(0);
    useEffect(()=>{
        const productsTotalPrices = products.map((product)=>{
            const price = product.price;
            const totalProductNumber = product.priceBags.map(priceBag=>priceBag.productNumber).reduce((a,b)=>a+ b)
            return price * totalProductNumber;
        })
        const total = productsTotalPrices.reduce((a,b)=>a+b);
        setValue(total)
    }, [formOrderState])
    return (
        <div className="flex">
            <span className="bg-blue-600 text-white p-2 rounded-l-lg">
             Total :
            </span>
            <span className="text-red-700 flex-1 p-2 rounded-r-xl bg-yellow-100">
              {value} Ar
            </span>
        </div>
    )
}

export function CreateOrderForm(props) {
  const {onSubmit, formOrderState, formOrderStateDispatch} = props;
  const [search, setSearch] = useState("");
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
            label={"Name"}
            placeholder="Order name"
            onChange={(e) => {
              formOrderStateDispatch({
                type: "SET_NAME",
                value: e.target.value,
              });
            }}
          />
          <CreateOrderInput
            label={"Location"}
            placeholder="Delivery location"
            onChange={(e) => {
              formOrderStateDispatch({
                type: "SET_Location",
                value: e.target.value,
              });
            }}
          />
          <div>
            <div>Status</div>
            {statues.map((status) => {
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
            })}
          </div>
        </div>
        <div>
            <ComputedTotal formOrderState={formOrderState}/>
            <button className="px-6 text-white mt-2 w-full py-2 rounded-xl bg-blue-600">
              save
            </button>
        </div>
      </form>
      <div className="flex flex-col">
        <div className="flex gap-2 shadow-md w-full items-center bg-blue-500 px-3 p-2 rounded-xl">
          <div className="text-white">Search :</div>
          <input
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            placeholder="Reference..."
            type="text"
            className="flex-1 py-1 px-2 border rounded-lg"
          />
        </div>
        <div className="overflow-y-auto mt-3 flex flex-col pb-3 gap-3 h-[300px]">
          {formOrderState.products
            .filter((each) => {
              if(search === ""){
                return true;
              }
              const result = each.reference.match(search);
              console.log(result)
              return result;
            })
            .map((product) => {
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
