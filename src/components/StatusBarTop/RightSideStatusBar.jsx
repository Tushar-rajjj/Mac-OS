import { useEffect, useState } from "react";
// import { BatteryFull, BatteryMedium, BatteryLow } from "lucide-react";
import {
  FaBatteryFull,
  FaBatteryQuarter,
  FaBatteryThreeQuarters,
  FaBatteryHalf,
  FaBatteryEmpty,
} from "react-icons/fa6";

import {
  IoBatteryFullOutline,
  IoBatteryHalfOutline,
  IoBatteryCharging,
  IoBatteryDeadOutline,
} from "react-icons/io5";
import Profile from "../../assets/Icons/Profile.svg";
import Toggle from "../../assets/Icons/Toggle.svg";
// import { set } from "ol/transform";

function RightSideStatusBar({
  setDisplayControlPanel,
  setDisplayDock,
  ...props
}) {
  const [time, setTime] = useState(0);
  const [date, setDate] = useState(0);
  const [month, setMonth] = useState(0);
  const [weekDay, setWeekDay] = useState(0);
  const [monthArray, setMonthArray] = useState([
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ]);
  function getTime() {
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
    setTime(`${formattedHours}:${formattedMinutes} ${ampm}`);

    const day = date.getDate();
    const monthData = date.getMonth() + 1;
    setDate(`${day}`);
    setMonth(monthArray[monthData - 1]);

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    setWeekDay(days[date.getDay()]);
  }

  const [battery, setBattery] = useState(100);
  const [batteryIsCharging, setBatteryIsCharging] = useState(false);

  function getBatteryPercentage() {
    navigator.getBattery().then((batt) => {
      setBattery(Math.floor(batt.level * 100));
      setBatteryIsCharging(batt.charging);
      batt.addEventListener("chargingchange", () => {
        setBatteryIsCharging(batt.charging);
      });
    });
  }

  function handleDock_PortfolioToggle() {
    if (props.displayDock === "flex") {
      setDisplayDock("hidden");
    } else {
      setDisplayDock("flex");
    }

    if (props.displayPortfolio === "flex") {
      props.setDisplayPortfolio("hidden");
    } else {
      props.setDisplayPortfolio("flex");
    }
  }

  function controlToggle() {
    setDisplayControlPanel("flex");
  }

  useEffect(() => {
    setInterval(() => {
      getTime();
      getBatteryPercentage();
    }, 1000);
  });

  const addClass = (target) => {
    if (target.className.includes("active")) {
      return;
    }
    target.className += " active";
  };

  return (
    <div className="w-1/2 h-full flex items-center justify-end gap-x-2">
      <img
        onClick={(e) => {
          addClass(e.target);
          handleDock_PortfolioToggle();
        }}
        src={Profile}
        className=" w-auto aspect-square h-full p-1.5 rounded-md cursor-pointer"
        alt=""
      />
      {battery === 100 && !batteryIsCharging && (
        // <FaBatteryFull className="text-green-500 text-xl cursor-pointer" />
        <IoBatteryCharging className="text-green-500 text-2xl cursor-pointer" />
      )}
      {battery > 40 && battery < 80 && !batteryIsCharging && (
        // <FaBatteryThreeQuarters className="text-white text-xl cursor-pointer" />
        <IoBatteryFullOutline className="text-white text-2xl cursor-pointer" />
      )}
      {/* {battery > 30 && battery < 60 && !batteryIsCharging && (
        // <FaBatteryHalf className="text-yellow-500 text-xl cursor-pointer" />
        <IoBatteryHalfOutline className="text-white text-2xl cursor-pointer" />
      )} */}
      {/* {battery > 10 && battery < 40 && !batteryIsCharging && (
        // <FaBatteryQuarter className="text-red-500 text-2xl cursor-pointer" />
      )} */}
      {battery <= 40 && (
        // <FaBatteryEmpty className="text-red-500 text-2xl cursor-pointer" />
        <IoBatteryDeadOutline className="text-red-500 text-2xl cursor-pointer" />
      )}
      {batteryIsCharging && (
        <IoBatteryCharging className="text-green-500 text-2xl cursor-pointer" />
      )}
      <img
        onClick={(e) => {
          addClass(e.target);
          controlToggle();
        }}
        src={Toggle}
        className=" w-auto aspect-square h-full p-1.5 rounded-md cursor-pointer scale-80 scale-x-103"
        alt=""
      />
      <div className="w-auto h-full flex items-center justify-center gap-x-1">
        <h4 className="w-auto h-full flex items-center justify-center px-1 text-[#ffffffe5] text-sm font-normal rounded-md">
          {weekDay}
        </h4>
        <h4 className="w-auto h-full flex items-center justify-center px-1 text-[#ffffffe5] text-sm font-normal rounded-md">
          {date}
        </h4>
        <h4 className="w-auto h-full flex items-center justify-center px-1 text-[#ffffffe5] text-sm font-normal rounded-md">
          {month}
        </h4>
        <h4 className="w-auto h-full flex items-center justify-center px-1 text-[#ffffffe5] text-sm font-normal rounded-md">
          {time}
        </h4>
      </div>
    </div>
  );
}

export default RightSideStatusBar;
