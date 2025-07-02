import React, { useState } from "react";
import ReactPortal from "./ReactPortal";


export default function PopUp(props) {
  const { onConfirm, name,button, children } = props;
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative flex flex-col">
      <label
        className="w-fit"
        onClick={() => {
          setOpened(true);
        }}
      >
        {button}
      </label>

      {opened && (
        <ReactPortal wrapperId="overlay">
          <div className="flex w-full h-full z-40 items-center justify-center">
            <div
              className="absolute w-[100vw] h-[100vh] bg-[#00000070] z-30"
              onClick={() => {
                setOpened(false);
              }}
            ></div>
            <div className="p-3 bg-white shadow-md rounded-xl z-50 min-w-[30px]">
              <div className="mb-2">
                <span className="text-xl">{name}</span>
              </div>
              <div>
                  {children}
              </div>
              <div className="flex gap-2 justify-end">
                  <button onClick={()=>{setOpened(false)}} className="bg-white border hover:brightness-110 duration-[200ms] border-blue-800 text-blue-700 rounded-xl py-1 px-3 text-white shadow-md">
                    Cancel
                  </button>
                  <button onClick={onConfirm} className="bg-red-500 rounded-xl py-1 hover:brightness-110 duration-[200ms] px-3 text-white shadow-md">
                    Confirm
                  </button>
              </div>
            </div>
          </div>
        </ReactPortal>
      )}
    </div>
  );
}