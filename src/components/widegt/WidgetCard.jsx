import React from "react";

function WidgetCard(props) {
  const sRef = React.useRef(null);
  const lRef = React.useRef(null);
  const mRef = React.useRef(null);

  const clickFn = (event) => {
    if (props.onSClick && sRef.current.contains(event.target)) {
      props.onSClick();
    } else if (props.onLClick && lRef.current.contains(event.target)) {
      props.onLClick();
    } else if (props.onMClick && mRef.current.contains(event.target)) {
      props.onMClick();
    }
  };

  return (
    <div draggable className="p-5 w-[45%] h-[70%] bg-[#ffffff18] backdrop-blur-2xl rounded-3xl flex flex-col items-center justify-between">
      <div className="top w-full h-auto flex text-normal flex-col items-start justify-start px-4 py-3 gap-1">
        <h4 className="text-white">{props.Title}</h4>
        <h5 className="text-[#ffffff6a]">{props.Subtitle}</h5>
      </div>
      {props.IconComponents}
      <div className="clock w-full h-auto py-1 flex items-center justify-center gap-3">
        <div
          ref={sRef}
          onClick={(e) => {
            clickFn(e);
          }}
          className="w-auto h-9 text-base font-semibold aspect-square rounded-full bg-amber-50 flex justify-center items-center cursor-pointer hover:bg-[#007AFF] hover:text-white transition-all duration-100"
        >
          S
        </div>
        <div
          ref={mRef}
          onClick={(e) => {
            clickFn(e);
          }}
          className="w-auto h-9 text-base font-semibold aspect-square rounded-full bg-amber-50 flex justify-center items-center cursor-pointer hover:bg-[#007AFF] hover:text-white transition-all duration-100"
        >
          M
        </div>
        <div
          ref={lRef}
          onClick={(e) => {
            clickFn(e);
          }}
          className="w-auto h-9 text-base font-semibold aspect-square rounded-full bg-amber-50 flex justify-center items-center cursor-pointer hover:bg-[#007AFF] hover:text-white transition-all duration-100"
        >
          L
        </div>
      </div>
    </div>
  );
}

export default WidgetCard;
