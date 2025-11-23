import { useEffect, useState } from "react";
import { ColorList } from "../ProductManagement/ColorList";
import PopUp from "../../PopUp";
import { OrderMoreInfoColorList } from "./OrderMoreInfoColorList";

export function OrderMoreInfoProductTableRow(props){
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
        <div className="bg-gray-300 flex justify-center items-center overflow-hidden h-[80px] w-[80px] mr-3 rounded-xl">
          {base64Image ? (
            <img
              style={{ transform: "scale(1.2)" }}
              src={`data:image/jpg;base64,${base64Image}`}
              width={80}
              height={80}
              alt=""
            />
          ) : (
            <div>loading...</div>
          )}
        </div>
      </td>
      <td>
        <span>
          <div className="text-lg text-left">{product.name}</div>
          <div className="text-sm text-red-500">{product.price} Ar</div>
        </span>
      </td>
      <td>
        <div className="text-left">{product.type}</div>
      </td>
      <td>
        <div className="text-center">{product.stock}</div>
      </td>
      <OrderMoreInfoColorList colors={product.priceBags} />
      <td className="">
        <div className="flex justify-center gap-1">
          <button className="rounded-xl hover:shadow-lg p-2 duration-[500ms] text-white">
            <img
              className="min-w-[20px] min-h-[20px]"
              src="/assets/oeil.svg"
              width={20}
              height={20}
              alt=""
            />
          </button>
          <PopUp
            onConfirm={deleteClickHandler}
            name="Delete product"
            button={
              <button className="rounded-xl p-2 duration-[500ms] hover:shadow-lg">
                <img
                  className="min-w-[20px] min-h-[20px]"
                  src="/assets/poubelle.svg"
                  width={20}
                  height={20}
                  alt=""
                />
              </button>
            }
          >
            <div className="flex flex-col gap-2">
              <div>
                Are you sure you want to delete the product referenced as{" "}
                <span className="text-red-500 rounded-md">
                  {product.name} ?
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


function StatusControl(props){
  const {status, product} = props;
  switch (status){
    case 0:
      return <div className="bg-gray-500 p-2 text-white">Unkown</div>
    case 1:
      return <div className="bg-gray-500 p-2 text-white">Local</div>
    case 2:
      return <div className="bg-gray-500 p-2 text-white">Production</div>
  }
}
