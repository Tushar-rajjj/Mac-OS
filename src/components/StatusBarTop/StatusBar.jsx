import React from "react";
import LeftSideStatusBar from "./LeftSideStatusBar";
import RightSideStatusBar from "./RightSideStatusBar";
import Notch from "./Notch";

function statusBar(props) {
  return (
    <div className="w-full h-8 px-4 flex items-center justify-between bg-[#00000050] relative z-10">
      <LeftSideStatusBar setDisplayWindow={props.setDisplayWindow} />
      <Notch></Notch>
      <RightSideStatusBar
        setDisplayControlPanel={props.setDisplayControlPanel}
        displayDock={props.displayDock}
        setDisplayDock={props.setDisplayDock}
        setDisplayPortfolio={props.setDisplayPortfolio}
        displayPortfolio={props.displayPortfolio}
      />
    </div>
  );
}

export default statusBar;
