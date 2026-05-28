import React from "react";
import { ChevronRight, SkipForward, Play } from "lucide-react";
import song from "../../../assets/songs/Lord Huron - The Night We Met.mp3";

function BottomControlPannel(props) {
  const songs = [
    {
      title: "The Night We Met",
      author: "Lord Huron",
      url: "Lord Huron - The Night We Met",
    },
    {
      title: "The Night We Met",
      author: "Lord Huron",
      url: "cigarette_after_sex_-_Apocalypse",
    },
    {
      title: "The Night We Met",
      author: "Lord Huron",
      url: "cigarette_after_sex_-_Apocalypse",
    },
    {
      title: "The Night We Met",
      author: "Lord Huron",
      url: "Lord Huron - The Night We Met",
    },
  ];

    // const brightnessRef = React.useRef(null);
    
    function handleBrightnessChange(e) {
      const brightnessValue = e.target.value;
      props.setBrightness(brightnessValue);
    }

  function playSongs() {
    const audio = new Audio(`${song}`);
    audio.play();
  }

  return (
    <div className="w-full h-auto flex flex-col justify-between gap-y-2 pb-4 text-[#ffffffdb]">
      <div className="BottomControlPannel1 w-full h-17.5 flex flex-col justify-center items-center gap-1  bg-[#06060611] border border-[#ffffff54] backdrop-blur-2xl rounded-2xl px-5">
        <div className="top w-full h-auto flex justify-between items-center">
          <h3 className="text-sm">Display</h3>
          <ChevronRight />
        </div>
        <input
          type="range"
          min="30"
          max="100"
          defaultValue="100"
          onChange={(e) => {handleBrightnessChange(e);}}
          className="w-full h-5 bg-[#ffffff2c] rounded-lg appearance-none cursor-pointer"
        />
      </div>
      <div className="BottomControlPannel1 w-full h-17.5 flex justify-between items-center gap-1  bg-[#06060611] border border-[#ffffff54] backdrop-blur-2xl gap-x-4 rounded-2xl px-5">
        <img
          className="w-auto h-[70%] rounded aspect-square"
          src="https://lh3.googleusercontent.com/LSngQVaax98epoOHEraRTMWA5R8h8zj4BOWD6Fg3TenHwTu0TPVW6hMAqN_kIH8bQerVYNW-LU5JoJM=w544-h544-l90-rj"
          alt=""
        />
        <h3>The Night we Meet</h3>
        <div
          onClick={() => {
            playSongs();
          }}
          className="w-auto h-full flex items-center gap-x-2 cursor-pointer"
        >
          <Play size={20} />
          <SkipForward size={20} color="#ffffff65" />
        </div>
      </div>
      <div className="BottomControlPannel1 w-full h-17.5 flex flex-col justify-center items-center gap-1  bg-[#06060611] border border-[#ffffff54] backdrop-blur-2xl rounded-2xl px-5">
        <div className="top w-full h-auto flex justify-between items-center">
          <h3 className="text-sm">Sound</h3>
          <ChevronRight />
        </div>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="50"
          className="w-full h-5 bg-[#ffffff2c] rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
}

export default BottomControlPannel;
