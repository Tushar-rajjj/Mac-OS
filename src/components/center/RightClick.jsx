import React from "react";
import { ChevronRight } from "lucide-react";

function RightClick({ display, top, left, setRandomWallpaperIndex,setCleanUp}) {
  // console.log({ ...props });

  function randomWallpaper() {
    const randomIndex = Math.floor(Math.random() * 10);
    setRandomWallpaperIndex(randomIndex);
    console.log(randomIndex)
  }

  return (
    <div
      style={{ display: display, top: top, left: left }}
      className="w-[15%] h-auto bg-[#00000064] text-[#ffffffc5] font-normal backdrop-blur-2xl hidden absolute flex-col justify-start items-start px-2 py-3 rounded-xl border border-[#ffffff70] shadow-lg"
    >
      <h4 className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        New Folder
      </h4>
      <h4 className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        Paste Item
      </h4>
      <div className="w-[90%] ml-2 h-0.5 my-1 bg-[#ffffff54]"></div>
      <h4 className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        Change Info
      </h4>
      <h4
        onClick={() => {randomWallpaper()}}
        className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50"
      >
        Change Wallpaper
      </h4>
      <div className="w-[90%] ml-2 h-0.5 my-1 bg-[#ffffff54]"></div>
      <h4 className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        Edit Widgets...
      </h4>
      <hr />
      <h4 className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        Use Stacks
      </h4>
      <div className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50 flex justify-between items-center">
        <h4>Sort By</h4>
        <ChevronRight size={20} />
      </div>
      <h4 onClick={()=>{
        setCleanUp(true)
      }} className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        Clean Up
      </h4>
      <div className="w-full h-auto p-2 py-1 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50 flex justify-between items-center">
        <h4>Clean Up By</h4>
        <ChevronRight size={20} />
      </div>
      <h4 className="w-full h-auto p-2 py-1.5 rounded-lg cursor-pointer hover:bg-[#0A85FF] hover:text-amber-50">
        Show View Options
      </h4>
    </div>
  );
}

export default RightClick;
