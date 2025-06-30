import "./ColorsInput.css";
import { useState, useEffect } from "react";

export default function ColorsInput(props) {
  const { setColors, color } = props;
  const [colorFragments, setColorFragments] = useState(color.colorFragments);
  const [name, setName] = useState(color.name);
  const [timeoutId, setTimeoutId] = useState();
  const [colorsTimeoutId, setColorsTimeoutId] = useState();
  useEffect(() => {
    if(colorsTimeoutId){
      clearTimeout(colorsTimeoutId)
    }
    const timeout = setTimeout(()=>{
      setColors((colors) => {
        const newColors = [...colors];
        const index = newColors.findIndex((newColor) => {
          return newColor.id === color.id;
        });
        newColors[index] = {
          ...color,
          name: name,
        };
        return newColors;
      });
    }, 1000)
    setColorsTimeoutId(timeout);
  }, [name]);
  useEffect(()=>{
    setColors((colors) => {
      const newColors = [...colors];
      const index = newColors.findIndex((newColor) => {
        return newColor.id === color.id;
      });
      newColors[index] = {
        ...color,
        colorFragments: colorFragments,
      };
      return newColors;
    });
  }, [colorFragments])


  useEffect(() => {
    setColorFragments(color.colorFragments);
    setName(color.name);
  }, [color]);

  const addNewColorFragment = () => {
    const lastColorFragmentId = colorFragments[colorFragments.length - 1].id;
    setColorFragments((colorFragments) => {
      const newColorFragments = [...colorFragments];
      newColorFragments.push({
        id: lastColorFragmentId + 1,
        color: "#000000",
      });
      return newColorFragments;
    });
  };

  const removeColorFragment = (id) => {
    const index = colorFragments.findIndex((colorFragment) => {
      return colorFragment.id === id;
    });
    if (colorFragments.length === 1) {
      return;
    }
    if (index < 0) {
      return colorFragments;
    }
    if (index >= 0) {
      setColorFragments((colorFragments) => {
        const newColorFragments = [...colorFragments];
        newColorFragments.splice(index, 1);
        return newColorFragments;
      });
    }
  };

  const onChangeHandler = (color, id) => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    const value = setTimeout(() => {
      setColorFragments((colorFragments) => {
        const index = colorFragments.findIndex((colorFragment) => {
          return colorFragment.id === id;
        });

        if (index < 0) {
          return colorFragments;
        }
        if (index >= 0) {
          const newColorFragments = [...colorFragments];
          newColorFragments[index] = {
            id: id,
            color: color,
          };
          return newColorFragments;
        }
        return colorFragments;
      });
    }, 1000);
    setTimeoutId(value);
  };
  return (
    <div className="flex w-full flex-col gap-2">
      <input
        type="text"
        value={name}
        className="py-1 px-2 w-full border rounded-xl"
        placeholder="Color name"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      {color.colorFragments.map((colorFragment, index) => {
        return (
          <ColorInput
            value={colorFragment.color}
            onRemoveEventHandler={removeColorFragment}
            id={colorFragment.id}
            label={"Color " + (index + 1)}
            key={colorFragment + index}
            onChangeHandler={onChangeHandler}
          />
        );
      })}
      <AddColorButton onClick={addNewColorFragment}>Add color</AddColorButton>
    </div>
  );
}

function AddColorButton(props) {
  return (
    <div className="bg-gray-200 w-fit px-1 text-gray-600 rounded-lg">
      <span>+</span>
      <button {...props} />
    </div>
  );
}

function ColorInput(props) {
  const { label, value, onChangeHandler, onRemoveEventHandler, id } = props;
  return (
    <div className="color-input-wrapper">
      <span>{label} : </span>
      <div>
        <label htmlFor={"color-input-" + value} className="flex gap-1 items-center border rounded-md p-1" >
          <div style={{ backgroundColor: value }} className="w-[20px] h-[20px] rounded-md"></div>
          <div>{value}</div>
          <input
            hidden
            onChange={(e) => {
              onChangeHandler(e.target.value, id);
            }}
            value={value}
            type="color"
            name=""
            id={"color-input-" + value}
          />
        </label>
      </div>
      <button
        className="rounded-md py-1 px-2 bg-red-500 text-white"
        onClick={() => {
          onRemoveEventHandler(id);
        }}
      >
        X
      </button>
    </div>
  );
}
