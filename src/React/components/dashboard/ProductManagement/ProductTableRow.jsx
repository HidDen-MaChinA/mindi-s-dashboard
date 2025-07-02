import { ColorList } from "./ColorList";
import "./Product.css";

export function ProductTableRow(props){
  const {product} = props;
  return (
    <tr className="">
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
          <button className="bg-red-500 rounded-xl py-1 px-3 text-white shadow-md">Delete</button>
        </div>
      </td>
    </tr>
  );
}
