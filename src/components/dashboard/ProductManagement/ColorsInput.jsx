import "./ColorsInput.css";
import {useState, useEffect} from "react";


export default function ColorsInput(props) {
  const { setColors, color } = props;
  const [colorFragments, setColorFragments] = useState(color.colorFragments);
  const [name, setName] = useState(color.name);
  const [timeoutId, setTimeoutId] = useState();
  useEffect(() => {
    setColors((colors) => {
      const newColors = [...colors];
      const index = newColors.findIndex((newColor) => {
        return newColor.id === color.id;
      });
      newColors[index] = { ...color, name: name, colorFragments: colorFragments };
      return newColors;
    });
  }, [colorFragments, name]);
  
  useEffect(()=>{
    setColorFragments(color.colorFragments);
    setName(color.name)
  }, [color])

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
    if(timeoutId !== undefined){
      clearTimeout(timeoutId);
    }
    const value = setTimeout(()=>{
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
    }, 1000)
    setTimeoutId(value);
  };
  return (
    <div style={{ border: "2px solid black" }}>
      <div>name</div>
      <input
        type="text"
        value={name}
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
            label={"color " + (index + 1)}
            key={colorFragment + index}
            onChangeHandler={onChangeHandler}
          />
        );
      })}
      <button onClick={addNewColorFragment}>Add Color</button>
    </div>
  );
}

function ColorInput(props) {
  const { label, value,onChangeHandler, onRemoveEventHandler, id } = props;
  return (
    <div>
      <span>{label}</span>
      <input
        onChange={(e) => {
          onChangeHandler(e.target.value, id);
        }}
        value={value}
        type="color"
        name=""
        id=""
      />
      <button
        onClick={() => {
          onRemoveEventHandler(id);
        }}
      >
        remove
      </button>
    </div>
  );
}
