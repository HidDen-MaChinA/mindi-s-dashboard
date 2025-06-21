import { useState, useEffect } from "react";

export function PriceBagColorRadioInput(props) {
  const { product, priceBag, setPriceBags, selected, setSelected } = props;
  const [counter, setCounter] = useState(0);
  const value = priceBag.colorId;
  useEffect(() => {
    setPriceBags((state) => {
      const index = state.findIndex((each) => {
        return each.colorId === selected;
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
    <span>
      <input
        {...{
          ...props,
          type: "radio",
          onChange: () => {
              console.log(selected)
            setSelected(value);
          },
          name: product.reference,
          product: undefined,
          setPriceBags: undefined,
          priceBag: undefined,
        }}
      />
      <div>
        {selected === value && (
          <div>
            <button
              className="p-3 bg-blue-500 text-white rounded-lg"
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
            <span>{counter}</span>
            <button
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
        )}
      </div>
    </span>
  );
}
