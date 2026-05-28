import { CircleMinus } from "lucide-react";
import ControlPanelCard from "./ControlPanelCard";
import { BsBrightnessAltHigh } from "react-icons/bs";
import { MdDarkMode,MdOutlineDoNotDisturbOn } from "react-icons/md";

function TopRightControlPannel() {
  return (
    <div className="w-1/2 h-full flex flex-col justify-center items-center gap-y-3">
      <div className="w-full h-1/2 bg-[#06060611] justify-center items-center border border-[#ffffff54] backdrop-blur-2xl rounded-2xl p-2 py-4 flex flex-col">
        <ControlPanelCard
          name1="Do not disturb"
          name2=""
          img={<MdOutlineDoNotDisturbOn className="text-white text-2xl"/>}
        />
      </div>
      <div className="w-full h-1/2 flex justify-center items-center overflow-hidden gap-2">
        <div className="w-1/2 h-full bg-[#06060611] justify-center items-center border border-[#ffffff54] backdrop-blur-2xl rounded-2xl p-2 py-4 flex flex-col gap-2">
          <ControlPanelCard name1="" name2="" img={<BsBrightnessAltHigh className="text-white text-2xl"/>} />
        </div>
        <div className="w-1/2 h-full bg-[#06060611] justify-center items-center border border-[#ffffff54] backdrop-blur-2xl rounded-2xl p-2 py-4 flex flex-col gap-2">
          <ControlPanelCard name1="" name2="" img={<MdDarkMode className="text-white text-2xl"/>} />
        </div>
      </div>
    </div>
  );
}

export default TopRightControlPannel;
