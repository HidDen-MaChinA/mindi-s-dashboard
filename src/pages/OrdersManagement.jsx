import DashBoardLayout from "../components/dashboard/layout";
import {useState, useReducer, useEffect} from "react";


const reducer = (state, action)=>{
    switch(action.type){
        case "SET_NAME":
            return {...state, name: action.value}
        case "SET_STATUS":
            return {...state, status: action.value}
        case "SET_PRODUCTS":
            return {...state, products: action.value}
    }
}

const initialOrderState = {
  id: "",
  name: "",
  status: "",
  products: [
    {
      id: "",
      name: "",
      reference: "",
      type: "", 
      price: 1,
      priceBags: [{
        color: "color name",
        colorId: "colorId",
        productNumber:1
      }]
    }
  ]
}

function productToFormProduct(product){
    const priceBags = [];
    const toReturn = {
        id: product.id,
        name: product.name,
        reference: product.reference,
        type: product.type,
        price: product.price,
        priceBags: priceBags
    }
    
}

export default function OrdersManagement(){
    const [formOrderState, formOrderStateDispatch] = useReducer(reducer, initialOrderState);
    const [products, setProducts] = useState([]);
    useEffect(()=>{
        window.dashboard.findAllProducts().then((res)=>{
            setProducts(res);
        })
    }, [])
    const onSubmit = () => {

    }
    return (
        <DashBoardLayout focused={"Orders"}>
           <div>
                <form onSubmit={onSubmit} >
                    <CreateOrderInput label={"name"} />
                    <select name="" id="">
                        <option value="1">Prod</option>
                        <option value="2">To deliver</option>
                        <option value="3">Delivered And Payed</option>
                    </select>
                </form>
                <div>
                    {
                        products.map((product)=>{
                            return <div>{product.reference}</div>
                        })
                    }
                </div>
                
            </div> 
        </DashBoardLayout>
    )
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