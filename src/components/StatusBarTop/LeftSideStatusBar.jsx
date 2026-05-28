import React from "react";
import Apple from "../../assets/Icons/Apple.svg";

function leftSideStatusBar({ setDisplayWindow }) {
  return (
    <div className="w-1/2 h-full flex items-center justify-start gap-x-2 relative z-50">
      <a
        className="w-auto aspect-square h-full flex items-center justify-center"
        href=""
      >
        <img src={Apple} className=" w-auto aspect-square h-[55%]" alt="" />
      </a>
      <h3 className="ml-2 text-white text-sm">Finder</h3>
      <h3 className="ml-2 text-white text-sm">File</h3>
      <h3 className="ml-2 text-white text-sm">Edit</h3>
      <h3 className="ml-2 text-white text-sm">View</h3>
      <h3 className="ml-2 text-white text-sm">Go</h3>
      <h3
        onClick={() => {
          setDisplayWindow("flex");
        }}
        className="ml-2 text-white cursor-pointer text-sm"
      >
        Window
      </h3>
      <h3 className="ml-2 text-white text-sm">Help</h3>
    </div>
  );
}

export default leftSideStatusBar;
