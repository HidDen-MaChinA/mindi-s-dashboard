import PopUp from "../../PopUp";
import { ColorList } from "./ColorList";
import "./Product.css";

export function ProductTableRow(props){
  const {product, setShouldReRender} = props;
  const deleteClickHandler = () => {
    window.dashboard.deleteProduct(product).then(()=>{
      setShouldReRender([]);
    })
  }
  return (
    <tr className="border-b border-b-gray-300">
      <td>
        <div className="bg-gray-300 mr-3 rounded-xl">
          <img src={product.image} width={100} height={100} alt="" />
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
          <button className="bg-blue-500 rounded-xl py-1 px-3 text-white shadow-md">Info</button>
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
                Are you sure you want to delete the product referenced as {" "}
                <span className="text-red-500 rounded-md">{product.reference} ?</span>
                <div className="text-red-500 text-sm rounded-md">*remember that this action is definitif</div>
                <div className="text-blue-500 max-w-[400px] text-sm rounded-md">*even though the product is deleted, orders that added the product will still have it</div>
              </div>
            </div>
          </PopUp>

        </div>
      </td>
    </tr>
  );
}
