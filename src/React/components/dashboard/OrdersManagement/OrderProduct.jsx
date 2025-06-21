import { ColorsChoice } from "./ColorsChoice";

export default function OrderProduct(props) {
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