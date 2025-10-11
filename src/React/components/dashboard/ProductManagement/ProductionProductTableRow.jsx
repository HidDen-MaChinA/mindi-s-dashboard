import PopUp from "../../PopUp";
import { ColorList } from "./ColorList";

export function ProductionProductTableRow(props) {
  const { product } = props;
  const deleteClickHandler = () => {
    console.log("delete");
  };
  return (
    <tr className="border-b border-b-gray-300">
      <td className="pt-2 pb-2">
        <div className="bg-gray-300 flex justify-center items-center overflow-hidden h-[80px] w-[80px] mr-3 rounded-xl">
          <img
            style={{ transform: "scale(1.2)" }}
            src={product.image}
            width={80}
            height={80}
            alt=""
          />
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
      <ColorList colors={product.colors} />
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
                Are you sure you want to remove the product referenced as{" "}
                <span className="text-red-500 rounded-md">
                  {product.name} ?
                </span>
                from production
                <div className="text-red-500 text-sm rounded-md">
                  * this action will remove the product from production database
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
