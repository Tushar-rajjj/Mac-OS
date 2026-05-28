import React from "react";

function CalendarCard() {
  const now = new Date();
  const daysInThisMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
  ).getDate();

  const firstDayOfMonth = new Date(
    now.getFullYear(),
    now.getMonth(),
    1,
  ).getDay();

  const currentDay = now.getDate();
  const currentMonth = now.toLocaleString("default", { month: "long" });

  const dateRef = React.useRef(null);
  if (dateRef.current !== null) {
    // dateRef.current[currentDay - 1].classList.add("bg-green-400", "text-white");
    console.log(dateRef.current);
  }
  // console.log(daysInThisMonth); // Result for May 2026: 31

  const [days, setDays] = React.useState(new Array(daysInThisMonth).fill(null));
  return (
    <div className="w-[80%] h-auto p-4 py-3 aspect-square rounded-2xl flex-col flex items-start justify-center bg-amber-50 gap-1 gap-y-0">
      <h3 className="text-[#E83F3E] text-xl">{currentMonth}</h3>
      <h3 className="tracking-[5.8px] text-green-400">M T W T F S S</h3>
      <div className="w-full h-auto grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          return (
            <div
              key={index}
              ref={dateRef}
              className="w-3 h-auto aspect-square rounded-full"
            >
              {index + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CalendarCard;
