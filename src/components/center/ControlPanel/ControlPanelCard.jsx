import { set } from "ol/transform";
import { useEffect, useState, useRef } from "react";

function ControlPanelCard(props) {
  const clickRef = useRef(null);
  const connectionRef = useRef(null);
  const [click, setClick] = useState(false);
  const [connection, setConnection] = useState("Off");
  const [temporary, setTemporary] = useState(props.name2);
  // if (props.online) {
  //   setClick(true);
  //   setConnection(props.name2);
  // } else {
  //   setClick(false);
  //   setConnection("Off");
  // }
  const handleClick = () => {
    // console.log(click)
    if (click) {
      clickRef.current.style.backgroundColor = "#ffffff1a";
    } else {
      clickRef.current.style.backgroundColor = "#5E5CE6";
    }
    if (click === true) {
      setConnection("Off");
    } else {
      setConnection(temporary);
    }
    setClick(!click);
  };

  // useEffect(() => {
  //   console.log(props.online)
  // }, [props.online])

  return (
    <div
      className={`w-full h-auto text-white flex items-center rounded-md cursor-pointer ${props.name1 === "" ? "gap-x-0 justify-center" : "gap-x-2 justify-start px-1"}`}
    >
      <div
        ref={clickRef}
        onClick={handleClick}
        className={`w-auto h-full aspect-square rounded-4xl flex items-center justify-center ${props.online === true ? "bg-[#5E5CE6]" : "bg-[#ffffff1a]"} p-2`}
      >
        {props.img}
      </div>
      {props.name1 !== "" && (
        <div className="">
          <h3 className="text-md">{props.name1}</h3>
          {props.name2 !== "" && (
            <h3 ref={connectionRef} className="text-[#ffffff95] text-xs">
              {connection}
            </h3>
          )}
        </div>
      )}
      <div className=""></div>
    </div>
  );
}

export default ControlPanelCard;
