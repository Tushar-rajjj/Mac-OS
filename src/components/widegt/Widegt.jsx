import React from "react";
import LeftWidget from "./LeftWidget";
import MiddleWidget from "./MiddleWidget";
import RightWidget from "./RightWidget";

function Widegt(props) {
  return (
    <div className="w-full h-full flex items-center justify-between bg-[#00000038] backdrop-blur-2xl">
      <LeftWidget />
      <MiddleWidget
        clockWidget={props.clockWidget}
        calendarWidget={props.calendarWidget}
        setClockWidget={props.setClockWidget}
        setCalendarWidget={props.setCalendarWidget}
        imageWidget={props.imageWidget}
        setImageWidget={props.setImageWidget}
        reminderWidget={props.reminderWidget}
        setReminderWidget={props.setReminderWidget}
        batteryWidget={props.batteryWidget}
        setBatteryWidget={props.setBatteryWidget}
      />
      <RightWidget />
    </div>
  );
}

export default Widegt;
