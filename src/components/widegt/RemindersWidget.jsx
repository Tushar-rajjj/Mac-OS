import React from "react";
import { Logs } from "lucide-react";

function RemindersWidget(props) {
  return (
    <div
      className={`${props.style ? props.style : "w-[93%] h-[55%]"} px-5 p-3 bg-white rounded-2xl flex flex-col justify-start items-start`}
    >
      <div className="w-full h-auto flex justify-between items-start">
        <div className="w-auto h-10 bg-[#007AFF] rounded-full aspect-square flex justify-center items-center">
          <Logs color="#fff" />
        </div>
        <h4 className="text-4xl font-semibold">5</h4>
      </div>
      <div className="w-full h-auto mt-2">
        <h3 className="text-base font-medium text-[#007AFF]">General List</h3>
        <h3 className="text-sm">
          Finish working on Big Sur UI Kit Create product presentation Don't
          forget to eat some lunch Take a break in the evening Prepare for the
          dinner with family
        </h3>
      </div>
    </div>
  );
}

export default RemindersWidget;
