import { useEffect, useState } from "react";
import { PriceBagColorRadioInput } from "./PriceBagColorRadioInput";

export function ColorsChoice(props) {
  const { product, formOrderStateDispatch } = props;
  const [priceBags, setPriceBags] = useState(product.priceBags);
  const [selected, setSelected] = useState();
  useEffect(() => {
    formOrderStateDispatch({
      type: "UPDATE_PRODUCT",
      value: { ...product, priceBags: priceBags },
    });
  }, [priceBags]);
  return (
    <div className="border flex w-full flex-col gap-1 p-3 rounded-b-xl">
      {priceBags.map((priceBag) => {
        return (
          <div className="flex gap-3 flex-1 bg-gray-200 rounded-xl px-3 py-2" key={"colors-choice-" + priceBag.color.name}>
            <PriceBagColorRadioInput
              selected={selected}
              setSelected={setSelected}
              setPriceBags={setPriceBags}
              key={priceBag.id + "pricebag" + priceBag.color.name}
              priceBag={priceBag}
              product={product}
            />
          </div>
        );
      })}
    </div>
  );
}
