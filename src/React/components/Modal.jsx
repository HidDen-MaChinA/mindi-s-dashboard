import React, { useState } from "react";
import ReactPortal from "./ReactPortal";


export default function Modal(props) {
  const { button, children } = props;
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
              {children}
            </div>
          </div>
        </ReactPortal>
      )}
    </div>
  );
}
