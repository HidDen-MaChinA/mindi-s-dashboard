import { ColorList } from "./ColorList";
import "./Product.css";

export function Product(props){
  const {product, variant} = props;
  return (
    <tr
      style={{ backgroundColor: variant ? "#dedede" : "white" }}
      className="product-wrapper"
    >
      <td className="reference">
        <div>
          <span>{product.reference}</span>
        </div>
      </td>
      <td className="type">
        <div>
          <span>{product.type}</span>
        </div>
      </td>
      <td className="stock">
        <div>
          <span>{product.stock}</span>
        </div>
      </td>
      <ColorList colors={product.colors} />
    </tr>
  );
}
