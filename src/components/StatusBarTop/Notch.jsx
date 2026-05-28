import React from "react";

const Notch = () => {
  return (
    <div className="w-40 h-full flex justify-center items-top relative">
      {/* <div className="w-5 h-1.5 bg-[#070607] rounded-2xl"></div> */}
      <div className="w-90 h-full bg-[#070607] rounded-b-lg p-2 flex justify-center items-center notch">
        <div className="w-auto h-full aspect-square rounded-full bg-[#141210] p-1">
          <div className="w-auto h-full aspect-square rounded-full bg-[#1B293D]"></div>
        </div>
      </div>
      {/* <div className="w-5 h-1.5 rounded-full after:content['*'] after:absolute after:top-0 after:right-0 after:w-3 after:h-auto after:aspect-square after:bg-[#070607] after:shadow-[rgb(34, 34, 34) -8px -8px]"></div> */}
    </div>
  );
};

export default Notch;
