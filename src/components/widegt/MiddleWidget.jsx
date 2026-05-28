import React from "react";
import WidgetCard from "./WidgetCard";
import PhotoCrd from "./PhotoCrd";
import ClockWidget1 from "./ClockWidget1";
import ClockWidget2 from "./ClockWidget2";
import RemindersWidget from "./RemindersWidget";
import CalendarCard from "./CalendarCard";
import BatterWidget from "./BatterWidget";

function MiddleWidget(props) {
  const onSClick = () => {
    alert("Small Clock Added");
  };

  const onLClick = () => {
    alert("Large Clock Added");
  };
  const onMClick = () => {
    alert("Medium Clock Added");
  };
  return (
    <div className="w-[53%] h-full p-10 px-18  overflow-y-scroll flex flex-wrap items-start justify-start gap-16 no-scrollbar">
      <WidgetCard
        Title="Clock Widget"
        Subtitle="Add clock on your screen"
        IconComponents={<ClockWidget1 size="130%" />}
        onSClick={() => props.setClockWidget(true)}
        onLClick={onLClick}
        onMClick={onMClick}
      />
      <WidgetCard
        Title="Clock Widget"
        Subtitle="Add clock on your screen"
        IconComponents={<ClockWidget2 size="130%" />}
        // onSClick={() => props.setClockWidget(true)}
        onLClick={onLClick}
        onMClick={onMClick}
      />
      <WidgetCard
        Title="Photos Widget"
        Subtitle="Your favorite Photos on your screen"
        IconComponents={<PhotoCrd />}
        onSClick={() => props.setImageWidget(true)}
        onLClick={onLClick}
        onMClick={onMClick}
      />
      <WidgetCard
        Title="Notes Widget"
        Subtitle="View all your notes"
        IconComponents={<BatterWidget />}
        onSClick={() => props.setBatteryWidget(true)}
        onLClick={onLClick}
        onMClick={onMClick}
      />
      <WidgetCard
        Title="Reminders Widget"
        Subtitle="One of your lists on the home scroom"
        IconComponents={<RemindersWidget />}
        onSClick={() => props.setReminderWidget(true)}
        onLClick={onLClick}
        onMClick={onMClick}
      />
      <WidgetCard
        Title="Calendar Widget"
        Subtitle="All Your Meetings in One Place"
        IconComponents={<CalendarCard />}
        onSClick={onSClick}
        onLClick={onLClick}
        onMClick={onMClick}
      />
    </div>
  );
}

export default MiddleWidget;
