import React from "react";
import { IoIosDesktop } from "react-icons/io";
const BatterWidget = (props) => {
  const [batteryLevel, setBatteryLevel] = React.useState(null);
  const [isCharging, setIsCharging] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(null);
  const angle = (batteryLevel / 100) * 180;
  React.useEffect(() => {
    navigator.getBattery().then((battery) => {
      setBatteryLevel(battery.level * 100);
      setIsCharging(battery.charging);
      setTimeLeft(
        battery.chargingTime > 0
          ? battery.chargingTime / 3600
          : battery.dischargingTime / 3600,
      );

      battery.addEventListener("levelchange", () => {
        setBatteryLevel(battery.level * 100);
      });
    });
  }, [batteryLevel, isCharging, timeLeft,props.size]);

  return (
    <div className={`w-55 h-auto aspect-square scale-${props.size} rounded-[38px] flex justify-center items-center bg-transparent border border-[#E5E7ED] overflow-hidden`}>
      <div className="w-50 h-auto aspect-square rounded-[35px] p-4 flex justify-start items-center flex-col bg-linear-to-t from-[#E3E4EA] to-[#F6F5F8] overflow-hidden">
        <div className="top w-full h-auto flex justify-between items-center font-semibold">
          <h1 className="text-5xl">{batteryLevel?.toFixed(0) || 0}%</h1>
          <div className="flex flex-col items-end justify-start text-[#131215]">
            <h3>{isCharging ? "Charging" : "Charged"}</h3>
            {/* <h3>{timeLeft?.toFixed(1) || 0}h left</h3> */}
          </div>
        </div>
        <div className="w-full h-auto aspect-square flex justify-center items-start mt-2 relative">
          <svg
            width="350"
            height="220"
            // className="w-[300px] h-[175px]"
            viewBox="0 110 350 220"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* <!-- Half ring background --> */}
            <path
              //   d="M 50 150 A 100 100 0 0 1 250 150"
              d="M 30 170 A 140 140 0 0 1 310 170"
              fill="none"
              stroke="#fff"
              strokeWidth="30"
              strokeLinecap="round"
            />

            {/* <!-- 75° progress --> */}
            <path
              //   d="M 50 150 A 100 100 0 0 1 250 150"
              d="M 30 170 A 140 140 0 0 1 310 170"
              fill="none"
              stroke={batteryLevel > 20 ? "#007AFF" : "#FF3B30"}
              strokeWidth="30"
              strokeLinecap="round"
              pathLength="180"
              strokeDasharray={angle + " 180"}
            />
          </svg>
          <div className="absolute top-10 right-14 text-6xl text-[#131215]">
            <IoIosDesktop />
          </div>
        </div>
        <div className="bottom"></div>
      </div>
    </div>
  );
};

export default BatterWidget;
