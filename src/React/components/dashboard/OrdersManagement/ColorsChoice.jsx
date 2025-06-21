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
    <div>
      {priceBags.map((priceBag) => {
        return (
          <div key={"colors-choice-" + priceBag.color}>
            <span>{priceBag.color}</span>
            <PriceBagColorRadioInput
              selected={selected}
              setSelected={setSelected}
              setPriceBags={setPriceBags}
              key={priceBag.id + "pricebag" + priceBag.color}
              priceBag={priceBag}
              product={product}
            />
          </div>
        );
      })}
    </div>
  );
}
