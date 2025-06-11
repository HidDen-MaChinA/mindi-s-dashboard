import { ColorList } from "./ColorList";
import "./Product.css";

export function Product(props){
  const {product, variant} = props;
  return (
    <div style={{backgroundColor: variant ? "#dedede" : "white"}} className="product-wrapper">
      <div className="values-wrapper">
          <div className="reference">{product.reference}</div>
          <div className="separator"/>
          <div className="type">{product.type}</div>
          <div className="separator"/>
          <div className="stock">{product.stock}</div>
          <div className="separator"/>
          <ColorList colors={product.colors}/>
      </div>
    </div>
  )
}
