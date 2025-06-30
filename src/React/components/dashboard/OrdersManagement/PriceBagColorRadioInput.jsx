import { useState, useEffect } from "react";
import { Color } from "../ProductManagement/ColorList";

export function PriceBagColorRadioInput(props) {
  const { product, priceBag, setPriceBags, selected, setSelected } = props;
  const [counter, setCounter] = useState(priceBag.productNumber);
  const value = priceBag.color.id;
  useEffect(() => {
    setPriceBags((state) => {
      const index = state.findIndex((each) => {
        return each.color.id === selected;
      });
      if (index < 0) {
        return state;
      }
      const newState = [...state];
      newState[index].productNumber = counter;
      return newState;
    });
  }, [counter]);
  return (
    <div className="w-full">
      <div className="flex gap-3 justify-between">
        <div className="flex gap-3">
          <input
            {...{
              ...props,
              type: "radio",
              onChange: () => {
                  console.log(selected)
                setSelected(value);
              },
              value: priceBag.color.name,
              name: product.reference,
              product: undefined,
              setPriceBags: undefined,
              priceBag: undefined,
            }}
          />
          <span className="">
            {priceBag.color.name}
          </span>
        </div>
        <div>
          <Color color={priceBag.color}/>
        </div>
      </div>
      <div>
        {selected === value && (
          <div className="flex flex-col gap-3 mt-3">
            <div>
              <span>how many </span>
              <span className="text-blue-800">{product.reference}</span>
              <span> with </span>
              <span className="text-blue-800">{priceBag.color.name}</span>
              <span> color ?</span>
            </div>
            <div className="flex gap-3">
              <button
                className="p-2 bg-white text-gray-600 rounded-lg"
                onClick={() => {
                  setCounter((state) => {
                    if (state + 1 > 99) {
                      return 99;
                    }
                    return state + 1;
                  });
                }}
              >
                Add
              </button>
              <div className="flex justify-center items-center">
                <div>
                  {counter}
                </div>
              </div>
              <button
                className="p-2 bg-white text-gray-600 rounded-lg"
                onClick={() => {
                  setCounter((state) => {
                    if (state - 1 < 0) {
                      return 0;
                    }
                    return state - 1;
                  });
                }}
              >
                remove
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
