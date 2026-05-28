import React from "react";
import { useRef, useState ,useEffect} from "react";

const ClockWidget2 = (props) => {
  const hourHand = useRef(null);
  const minuteHand = useRef(null);
  const secondHand = useRef(null);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [weekday, setWeekday] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const hours = now.getHours() % 12;
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      setHours(hours);
      setMinutes(minutes);

      const days = [
      "SUNDAY",
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
      "SATURDAY",
    ];

    const date = new Date();
    setWeekday(days[date.getDay()]);
      // console.log(hours, minutes, seconds);
      hourHand.current.style.transform = `rotate(${((hours + minutes / 60) * 30).toFixed(0)}deg)`;
      minuteHand.current.style.transform = `rotate(${((minutes + seconds / 60) * 6).toFixed(0)}deg)`;
      secondHand.current.style.transform = `rotate(${((seconds * 6).toFixed(0))}deg)`;
    };

    updateTime(); // initial call

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`w-45 h-auto scale-${props.size} aspect-square flex items-center justify-center bg-linear-to-t from-[#EAEAF3] to-[#EEF0F6] rounded-3xl p-2`}
    >
      <div className="w-full h-auto aspect-square rounded-full bg-linear-to-b from-[#EAEAF3] to-[#EEF0F6] shadow-lg shadow-black-500/5 relative flex items-center justify-center">
        <div className="absolute top-1 left-1/2 w-[1.5px] h-2 bg-gray-800 rounded-full"></div>
        <div className="absolute top-1/2 right-1 w-2 h-[1.5px] bg-gray-800 rounded-full"></div>
        <div className="absolute bottom-1 left-1/2 w-[1.5px] h-2 bg-gray-800 rounded-full"></div>
        <div className="absolute top-1/2 left-1 w-2 h-[1.5px] bg-gray-800 rounded-full"></div>

        <div className="time absolute top-1/8 right-1/28 text-2xl font-semibold transform -translate-x-1/2 -translate-y-1/2">
          {hours.toString().padStart(2, '0')}
        </div>
        <div className="time absolute top-2/7 right-1/12 text-3xl font-light transform -translate-x-1/5 -translate-y-1/2">
          {minutes.toString().padStart(2, '0')}
        </div>

        <div
          ref={hourHand}
          className={`hour-hand w-2 h-1/3 bg-linear-to-b from-[#C8C9D1] to-[#848997] rounded-full origin-bottom absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-1/2`}
        ></div>
        <div
          ref={minuteHand}
          className={`minute-hand w-1 h-2/5 bg-linear-to-b from-[#C8C9D1] to-[#848997] rounded-full origin-bottom absolute top-12.5 left-1/2 transform -translate-x-1/2 -translate-y-1/2`}
        ></div>
        <div
          ref={secondHand}
          className={`second-hand w-0.5 h-1/2 bg-red-500 rounded-full origin-bottom absolute top-10.5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 `}
        ></div>

        <div className="small-circle absolute top-1/2 left-1/2 w-5 h-5 shadow-lg bg-linear-to-b from-[#C8C9D1] to-[#848997] rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="big-circle absolute top-1/2 left-1/2 w-10 h-10 shadow-lg bg-[#F7F7F9] opacity-50 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>

        <div className="day absolute bottom-1/10 left-1/2 text-[10px] text-red-500 font-normal transform -translate-x-1/2 -translate-y-1/2">
          {weekday}
        </div>
      </div>
    </div>
  );
};

export default ClockWidget2;
