import React, { useState } from "react";
import ColorsInput from "./ColorsInput";
import "./CreateProductForm.css";

export default function CreateProductForm(props) {
  const { state, dispatch, onSubmit, removeColor,addNewColor , colors, setColors } = props;
  const [image, setImage] = useState(null);
  const handleChange = (e, action) => {
      dispatch({ type: action, value: e.target.value });
  };
  return (
    <div className="relative">
      <div className="flex w-full">
      <form className="flex flex-col gap-1 p-2" onSubmit={onSubmit} >
          <div className="w-full flex flex-col gap-2">
            <div className="w-full flex justify-center">
              <div className="w-[150px] h-[150px] relative overflow-hidden justify-center items-center bg-gray-300 rounded-xl flex">
                {
                  image && <img src={image} height={150} width={150} className="absolute" alt="" />
                }
              </div>
            </div>
            <input type="file" id="image-input" onChange={(e)=>{
              const file = e.target.files[0];
              if(file){
                dispatch({type: "SET_IMAGE", value: file})
                setImage(URL.createObjectURL(file));
              }
            }} hidden />
            <div className="w-full">
              <label htmlFor="image-input" className="flex text-gray-400 w-full px-3 w-full mt-1 py-1 border rounded-lg shadow-md">
                <p className="w-full text-center">
                  Add an image
                </p>
              </label>
            </div>
          </div>
          <CreateProductInput
            value={state.name}
            placeholder="Nom..."
            label={"Nom :"}
            onChange={(e) => {
              handleChange(e, "SET_NAME");
            }}
          />
          <CreateProductInput
            value={state.type}
            placeholder="Macramer, Fleur"
            label={"Type :"}
            onChange={(e) => {
              handleChange(e, "SET_TYPE");
            }}
          />
          <CreateProductInput
            value={state.stock}
            placeholder="0"
            label={"Stock :"}
            onChange={(e) => {
              handleChange(e, "SET_STOCK");
            }}
            type="number"
          />
          <CreateProductPriceInput
            value={state.price}
            placeholder="10000"
            label={"Price:"}
            onChange={(e) => {
              handleChange(e, "SET_PRICE");
            }}
            type="number"
          />
          <button className="p-2 mt-3 bg-blue-500 text-white rounded-lg">save</button>
        </form>
        <div className="flex">
            <div className="p-4 flex flex-col gap-3">
            <div className="flex w-full justify-end">
              <button className="p-1 bg-gray-200 text-gray-600 rounded-lg" onClick={addNewColor}> + Add Color Set</button>
            </div>
            <div className="max-h-[350px] flex flex-col gap-3 overflow-y-auto">
              {colors.map((color, i) => {
                return (
                  <div className="p-3 rounded-xl border relative" key={"color-add-" + i}>
                    <div className="pt-4">
                      <ColorsInput color={color} setColors={setColors} />
                    </div>
                    <button className="text-gray-600 absolute top-0 w-[25px] h-[25px] rounded-lg hover:bg-gray-200 duration-[500ms] right-0" onClick={() => removeColor(color.id)}>
                      x
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreateProductPriceInput(props){
  const { label } = props;
  return (
    <div className="w-full">
      <div>{label}</div>
      <div className="flex relative border shadow-sm rounded-xl w-full">
        <input className="px-3 flex-1 py-1 border rounded-l-lg" type="text" {...{ ...props, label: undefined }} />
        <div className="h-full py-1 px-3 border rounded-r-lg">Ar</div>
      </div>
    </div>
  );
}

function CreateProductInput(props) {
  const { label } = props;
  return (
    <div className="w-full">
      <div>{label}</div>
      <input className="px-3 w-full mt-1 py-1 border rounded-lg shadow-md" type="text" {...{ ...props, label: undefined }} />
    </div>
  );
}
