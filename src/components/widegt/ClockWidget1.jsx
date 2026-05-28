import React from "react";
import { useRef, useState } from "react";

function ClockWidget1(props) {
  // const hourRef = useRef(0);
  // const minuteRef = useRef(0);
  // const secondRef = useRef(0);

  // const [hours, setHours] = useState(0);
  // const [minutes, setMinutes] = useState(0);
  // const [seconds, setSeconds] = useState(0);

  // setInterval(() => {
  //   const now = new Date();
  //   setMinutes(now.getMinutes());
  //   setSeconds(now.getSeconds());
  //   setHours(now.getHours() % 12 || 12);
  // }, 1000);

  const [time, setTime] = useState(0);
  const [date, setDate] = useState(0);
  const [month, setMonth] = useState(0);
  const [weekDay, setWeekDay] = useState(0);
  const [monthArray, setMonthArray] = useState([
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ]);
  function getTime() {
    const date = new Date();
    let hours = date.getHours();
    if (hours < 10) {
      hours = `0${hours}`;
    }
    // console.log(hours)
    const minutes = date.getMinutes();
    // const ampm = hours >= 12 ? "PM" : "AM";
    // const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
    setTime(`${hours}:${formattedMinutes}`);

    const day = date.getDate();
    const monthData = date.getMonth() + 1;
    setDate(`${day}`);
    setMonth(monthArray[monthData - 1]);

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    setWeekDay(days[date.getDay()]);
  }
  setInterval(getTime, 1000);

  return (
    <>
      <div className="w-40 h-auto aspect-square flex justify-start items-center rounded-2xl bg-[#EAEAF3] p-2 relative overflow-hidden">
        <div className="digital-clock flex flex-col justify-center items-center text-[#3D404A] ml-5">
          <h1 className="text-7xl font-bold">
            {time ? time.split(":")[0] : ""}
          </h1>
          <h1 className="text-7xl font-bold">
            {time ? time.split(":")[1] : ""}
          </h1>
        </div>
        <div className="flex justify-center items-center gap-1 -rotate-90 month absolute top-17 -right-5">
          <h3 className="text-base font-bold">{date}, </h3>
          <h3 className="text-base font-thin">{month}</h3>
          <h3 className="bg-white text-red-600 py-1 px-2 text-[0.5rem] font-semibold rounded-2xl">
            {weekDay}
          </h3>
        </div>
      </div>
    </>
  );
}

export default ClockWidget1;
