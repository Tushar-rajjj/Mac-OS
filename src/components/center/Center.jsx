import React, { useEffect, useState, useRef } from "react";
import ControlPanel from "./ControlPanel/ControlPanel.jsx";
import Map from "../Apps/Map.jsx";
import Wallpaper from "../Apps/Wallpaper.jsx";
import Window from "../StatusBarTop/Window.jsx";
import RightClick from "./RightClick.jsx";
import Portfolio from "../Apps/Portfolio/Portfolio.jsx";
import ClockWidget1 from "../widegt/ClockWidget1.jsx";
import ClockWidget2 from "../widegt/ClockWidget2.jsx";
import ImageWidget from "../widegt/PhotoCrd.jsx";
import RemindersWidget from "../widegt/RemindersWidget.jsx";
import CalenderWidget from "../widegt/CalendarCard.jsx";
import BatteryWidget from "../widegt/BatterWidget.jsx";

function Center(props) {
  const clockRef = useRef(null);
  const imageRef = useRef(null);
  const batteryRef = useRef(null);
  const [left, setLeft] = useState("0px");
  const [topp, setTopp] = useState("0px");
  const [clockLeft, setClockLeft] = useState("10px");
  const [clockTop, setClockTop] = useState("10px");
  const [imageTop, setImageTop] = useState("10px");
  const [imageLeft, setImageLeft] = useState("10px");
  const [batteryTop, setBatteryTop] = useState("10px");
  const [batteryLeft, setBatteryLeft] = useState("10px");
  const [displayMenu, setDisplayMenu] = useState("none");
  const [randomWallpaperIndex, setRandomWallpaperIndex] = useState(null);
  // const  [displayControlPanel, setDisplayControlPanel] = React.useState("flex");
  // const  [displayWindow, setDisplayWindow] = React.useState("none");
  const [isClockDragging, setIsClockDragging] = useState(false);
  const [isImageDragging, setIsImageDragging] = useState(false);
  const [isBatteryDragging, setIsBatteryDragging] = useState(false);
  // const [isClockDragging, setIsClockDragging] = useState(false);

  const openMenu = (e) => {
    // console.log(e);
    setLeft(e.clientX + "px");
    setTopp(e.clientY - 40 + "px");
    if (displayMenu === "none") {
      setDisplayMenu("flex");
    }
  };

  const closeMenu = (e) => {
    if (e.target.id === "create" || e.target.id === "closeMenu") {
      if (props.displayControlPanel === "flex") {
        props.setDisplayControlPanel("none");
      }
      if (props.displayWindow === "flex") {
        props.setDisplayWindow("none");
      }
      if (displayMenu === "flex") {
        setDisplayMenu("none");
      }
    }
  };

  if (randomWallpaperIndex !== null) {
    const wallpapers = [
      "Big-Sur-Color-Night",
      "BloodDiamond",
      "Lone-Dune-Wolf",
      "catalina",
      "Mountain-Landscape-Dark",
      "peak",
      "galaxy",
      "Dark",
      "Dune",
      "solar-grad",
    ];
    const randomWallpaper = wallpapers[randomWallpaperIndex];
    props.setActiveBg(randomWallpaper);
    console.log(randomWallpaperIndex);
    setRandomWallpaperIndex(null);
  }

  useEffect(() => {}, [
    displayMenu,
    left,
    topp,
    props.displayControlPanel,
    props.displayWindow,
  ]);

  function handleMouseMove(
    e,
    isDraging,
    ref,
    stateTop,
    stateLeft,
    setStateTop,
    setStateLeft,
  ) {
    if (isDraging) {
      setStateLeft(e.clientX + "px");
      setStateTop(e.clientY - 40 + "px");
    }
    if (ref.current) {
      ref.current.style.top = stateTop;
      ref.current.style.left = stateLeft;
      if (isDraging) {
        ref.current.style.transform = "translate(-50%, -50%)";
      }
    }
  }

  return (
    <div
      id="create"
      onContextMenu={(e) => {
        e.preventDefault();
        openMenu(e);
      }}
      onClick={(e) => {
        closeMenu(e);
      }}
      className="w-full relative h-full rounded-2xl overflow-hidden"
    >
      <ControlPanel
        display={props.displayControlPanel}
        setBrightness={props.setBrightness}
      />
      {/* <Map/> */}
      <Window display={props.displayWindow} />
      {/* <Wallpaper setDisplayApp={props.setDisplayApp} activeBg={props.activeBg} setActiveBg={props.setActiveBg}/> */}
      <Portfolio display={props.displayPortfolio} />
      <RightClick
        display={displayMenu}
        top={topp}
        left={left}
        setRandomWallpaperIndex={setRandomWallpaperIndex}
        setCleanUp={props.setCleanUp}
      />
      {props.clockWidget && (
        <div
          className={`w-fit h-fit fixed`}
          ref={clockRef}
          onDoubleClick={() => setIsClockDragging(true)}
          onMouseMove={(e) => {
            handleMouseMove(
              e,
              isClockDragging,
              clockRef,
              clockTop,
              clockLeft,
              setClockTop,
              setClockLeft,
            );
          }}
          onClick={() => {
            setIsClockDragging(false);
          }}
        >
          <ClockWidget1 style="m-2" size="125%" />
        </div>
      )}
      <div className="w-fit h-fit fixed">
        {props.calendarWidget && (
          <CalenderWidget style="w-[100%] h-[100%] m-2" />
        )}
      </div>
      {props.imageWidget && (
        <div
          className="w-[20%] h-[20%] fixed"
          ref={imageRef}
          onDoubleClick={() => setIsImageDragging(true)}
          onMouseMove={(e) => {
            handleMouseMove(
              e,
              isImageDragging,
              imageRef,
              imageTop,
              imageLeft,
              setImageTop,
              setImageLeft,
            );
          }}
          onClick={() => {
            setIsImageDragging(false);
          }}
        >
          <ImageWidget style="w-[105%] h-[100%] m-2" size="20%" />
        </div>
      )}
      {props.batteryWidget && (
        <div
          className="w-auto h-fit fixed"
          ref={batteryRef}
          onDoubleClick={() => setIsBatteryDragging(true)}
          onMouseMove={(e) => {
            handleMouseMove(
              e,
              isBatteryDragging,
              batteryRef,
              batteryTop,
              batteryLeft,
              setBatteryTop,
              setBatteryLeft,
            );
          }}
          onClick={() => {
            setIsBatteryDragging(false);
          }}
        >
          <BatteryWidget style="w-[50%] h-[50%] m-2" size="75" />
        </div>
      )}
      <div className="w-fit h-fit fixed">
        {props.reminderWidget && (
          <RemindersWidget style="w-[20%] h-[20%] m-2" size="130%" />
        )}
      </div>
    </div>
  );
}

export default Center;
