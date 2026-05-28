import React from "react";
import TopControlPannel from "./TopControlPannel";
import BottomControlPannel from "./BottomControlPannel";

function ControlPanel(props) {
  return (
    <div
      id="controlPanel"
      style={{ display: props.display }}
      className="w-90 h-110 px-4 absolute right-4 top-3 bg-[#31313142] backdrop-blur-2xl rounded-2xl flex flex-col justify-between border border-[#ffffff70] shadow-lg z-50"
    >
      <TopControlPannel />
      <BottomControlPannel setBrightness={props.setBrightness} />
    </div>
  );
}

export default ControlPanel;
