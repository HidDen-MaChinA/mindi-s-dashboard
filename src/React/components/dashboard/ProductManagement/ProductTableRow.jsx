import { useEffect, useState } from "react";
import PopUp from "../../PopUp";
import { ColorList } from "./ColorList";
import "./Product.css";

export function ProductTableRow(props){
  const {product, setShouldReRender} = props;
  const [base64Image, setBase64Image] = useState(null);
  useEffect(()=>{
      window.dashboard.loadImageAsBase64(product).then((productImageLoaded)=>{
        console.log(productImageLoaded)
        setBase64Image(productImageLoaded.image)
      });
  }, [])
  const deleteClickHandler = () => {
    window.dashboard.deleteProduct(product).then(()=>{
      setShouldReRender([]);
    })
  }
  return (
    <tr className="border-b border-b-gray-300">
      <td className="pt-2 pb-2">
        <div className="bg-gray-300 flex justify-center items-center overflow-hidden h-[120px] w-[120px] mr-3 rounded-xl">
          {
            base64Image ? <img style={{transform: "scale(1.2)"}} src={`data:image/jpg;base64,${base64Image}`} width={100} height={100} alt="" /> : <div>loading...</div>
          }
        </div>
      </td>
      <td>
        <span>
          <div className="text-lg text-left">{product.reference}</div>
          <div className="text-sm text-red-500">{product.price} Ar</div>
        </span>
      </td>
      <td>
        <div className="text-left">{product.type}</div>
      </td>
      <td>
        <div className="text-center">{product.stock}</div>
      </td>
      <ColorList colors={product.colors} />
      <td className="">
        <div className="flex justify-center gap-3">
          <button className="bg-blue-500 rounded-xl py-1 px-3 text-white shadow-md">
            Info
          </button>
          <PopUp
            onConfirm={deleteClickHandler}
            name="Delete product"
            button={
              <button className="bg-red-500 rounded-xl py-1 px-3 text-white shadow-md">
                Delete
              </button>
            }
          >
            <div className="flex flex-col gap-2">
              <div>
                Are you sure you want to delete the product referenced as{" "}
                <span className="text-red-500 rounded-md">
                  {product.reference} ?
                </span>
                <div className="text-red-500 text-sm rounded-md">
                  *remember that this action is definitif
                </div>
                <div className="text-blue-500 max-w-[400px] text-sm rounded-md">
                  *even though the product is deleted, orders that added the
                  product will still have it
                </div>
              </div>
            </div>
          </PopUp>
        </div>
      </td>
    </tr>
  );
}
