import React from "react";
import { Forward, SquaresSubtract, CircleX, Command } from "lucide-react";

function Window(props) {
  // console.log(props.display)
  return (
    <div
      className={`w-[13%] h-62 absolute top-1 left-60 text-base text-[#ffffffc5] font-normal items-start justify-start flex-col px-2 py-3 bg-[#00000064] backdrop-blur-2xl rounded-2xl border border-[#ffffff70] shadow-lg z-50 ${props.display === "flex" ? "flex" : "hidden"}`}
    >
      <h4 className="w-full hover:bg-[#0A85FF] p-2 py-1 rounded-lg cursor-pointer">
        Minimize
      </h4>
      <div className="w-full flex items-center justify-start hover:bg-[#0A85FF] hover:text-amber-50 p-2 py-1 rounded-lg cursor-pointer gap-x-2">
        <Forward size={20} />
        <h4>Bring All to Front</h4>
      </div>
      <div className="w-full flex items-center justify-start gap-x-2 hover:bg-[#0A85FF] hover:text-amber-50 p-2 py-1 rounded-lg cursor-pointer">
        <div className="w-full flex items-center justify-start gap-x-2">
          <SquaresSubtract size={20} />
          <h4>View All Tabs</h4>
        </div>
        <Command size={15} color="#B4AFB0" />
      </div>
      <h4 className="w-full hover:bg-[#0A85FF] hover:text-amber-50 p-2 py-1 rounded-lg cursor-pointer">
        Open New Tab
      </h4>
      <h4 className="w-full hover:bg-[#0A85FF] hover:text-amber-50 p-2 py-1 rounded-lg cursor-pointer">
        Go to Previous Tab
      </h4>
      <div className="w-full flex items-center justify-start gap-x-2 hover:bg-[#0A85FF] hover:text-amber-50 p-2 py-1 rounded-lg cursor-pointer">
        <div className="w-full flex items-center justify-start gap-x-2">
          <CircleX size={17} />
          <h4>Close Tab</h4>
        </div>
        <Command size={15} color="#B4AFB0" />
      </div>
      <h4 className="w-full hover:bg-[#0A85FF] hover:text-amber-50 p-2 py-1 rounded-lg cursor-pointer">
        Full Screen
      </h4>
    </div>
  );
}

export default Window;
