import React, { useEffect, useRef ,useState} from "react";
import ControlPanelCard from "./ControlPanelCard";
import { PiBluetoothBold } from "react-icons/pi";
import { FaWifi } from "react-icons/fa";
import { IoMdWifi } from "react-icons/io";

function TopLeftControlPannel() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  // console.log(navigator.onLine)

  // const isOnline = useRef(navigator.onLine);


  useEffect(() => {
    window.addEventListener("offline", () => {
      // isOnline.current = false;
      setIsOnline(false);
      console.log("Internet connection lost!",isOnline);
    });

    window.addEventListener("online", () => {
      // isOnline.current = true;
      setIsOnline(true);
      console.log("Internet connection restored!",isOnline);
    });
    // console.log(isOnline.current);
  }, [isOnline]);

  return (
    <div className="w-1/2 h-auto bg-[#06060611] border border-[#ffffff54] backdrop-blur-2xl rounded-2xl p-2 py-4 flex flex-col gap-2">
      <ControlPanelCard
        name1="WiFi"
        name2="Airtel 2nd"
        img={<FaWifi />}
        online={isOnline}
      />
      <ControlPanelCard
        name1="Bluetooth"
        name2="Vivo T3"
        img={<PiBluetoothBold />}
      />
      <ControlPanelCard name1="Airdrop" name2="Buds T110" img={<IoMdWifi />} />
    </div>
  );
}

export default TopLeftControlPannel;
