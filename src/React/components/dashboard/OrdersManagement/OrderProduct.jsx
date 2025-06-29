import { ColorsChoice } from "./ColorsChoice";

export default function OrderProduct(props) {
  const { product, formOrderStateDispatch } = props;
  return (
    <div>
      <div className="flex p-3 w-[500px] border gap-2 items-center rounded-t-xl">
        <div className="w-[50px] h-[50px] bg-gray-300 rounded-lg"></div>
        <div>{product.reference}</div>
      </div>
      <ColorsChoice formOrderStateDispatch={formOrderStateDispatch} product={product} />
    </div>
  );
}