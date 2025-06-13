import ColorsInput from "./ColorsInput";
import "./CreateProductForm.css";
import { useState } from "react";

export default function CreateProductForm(props) {
  const { state, dispatch, onSubmit, removeColor,addNewColor , colors, setColors } = props;
  const [debounce, setDebounce] = useState();
  const handleChange = (e, action) => {
    if (debounce) {
      clearTimeout(debounce);
    }
    const timeoutId = setTimeout(() => {
      console.log(state);
      dispatch({ type: action, value: e.target.value });
    }, 1000);
    setDebounce(timeoutId);
  };
  return (
    <div className="create-product-form-wrapper">
      <div className="create-product-form">
        <form onSubmit={onSubmit} className="create-product-simple-inputs">
          <CreateProductInput
            label={"Reference"}
            onChange={(e) => {
              handleChange(e, "SET_REFERENCE");
            }}
          />
          <CreateProductInput
            label={"type"}
            onChange={(e) => {
              handleChange(e, "SET_TYPE");
            }}
          />
          <CreateProductInput
            label={"stock"}
            onChange={(e) => {
              handleChange(e, "SET_STOCK");
            }}
            type="number"
          />
          <TextArea
            label="Description"
            onChange={(e) => {
              handleChange(e, "SET_DESCRIPTION");
            }}
          />
          <button>save</button>
        </form>
        <div className="create-product-color-input-form-wrapper">
            <div className="create-product-color-input-form">
            <div className="add-new-color-btn-wrapper">
              <button onClick={addNewColor}>addColor</button>
            </div>
            {colors.map((color, i) => {
              return (
                <div key={"color-add-" + i}>
                  <ColorsInput color={color} setColors={setColors} />
                  <button onClick={() => removeColor(color.id)}>
                    remove color set
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function TextArea(props) {
  const { label } = props;
  return (
    <div className="create-product-input-wrapper">
      <span>{label}</span>
      <textarea
        rows={4}
        cols={10}
        name={label}
        type="text"
        {...{ ...props, label: undefined }}
      />
    </div>
  );
}

function CreateProductInput(props) {
  const { label } = props;
  return (
    <div className="create-product-input-wrapper">
      <span>{label}</span>
      <input type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}
