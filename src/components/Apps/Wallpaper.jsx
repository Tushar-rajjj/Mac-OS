import React, { useState } from "react";
import AppsTop from "./AppsTop";

const Wallpaper = (props) => {
  const [wallPapers, setWallPapers] = useState([
    {
      name: "Blood Diamond",
      url: "BloodDiamond",
    },
    // {
    //   name: "Desktop Wallpaper",
    //   url: "DesktopWallpaper",
    // },
    {
      name: "Big-Sur-Color-Night",
      url: "Big-Sur-Color-Night",
    },
    {
      name: "Lone-Dune-Wolf",
      url: "Lone-Dune-Wolf",
    },
    {
      name: "catalina",
      url: "catalina",
    },
    {
      name: "Mountain Landscape",
      url: "Mountain-Landscape-Dark",
    },
    {
      name: "peak",
      url: "peak",
    },
    {
      name: "Dark",
      url: "Dark",
    },
    {
      name: "Dune",
      url: "Dune",
    },
    {
      name: "galaxy",
      url: "galaxy",
    },
    {
      name: "solar grad",
      url: "solar-grad",
    },
  ]);
  return (
    <>
      <AppsTop setDisplayApp={props.setDisplayApp} appName={"Wallpaper"} />
      <div className="Active-wallpaper overflow-hidden overflow-y-scroll border-3 border-[#353537] bg-[#1B1B1D] w-screen h-full flex flex-col justify-start items-center text-[#FEFEFE]">
        <div
          className={`w-150 h-auto aspect-2/1 rounded-2xl bg-[url(./assets/Wallpapers/${props.activeBg}.webp)] bg-center bg-no-repeat bg-cover mt-15`}
        ></div>
        <div className="w-150 h-auto mt-10 gap-5 flex flex-col justify-start items-start">
          <h3 className="text-3xl font-normal">Current Wallpaper</h3>
          <p className="text-base">Dynamic wallpaper</p>
        </div>
        <div className="w-full h-auto px-10 my-10 gap-5 flex flex-col justify-start items-start">
          <h3 className="text-3xl font-normal">Dynamic Wallpaper</h3>
          <div className="w-full h-auto gap-5 whitespace-nowrap flex justify-start items-start">
            {wallPapers.map((wallpaper, index) => {
              return (
                <div
                  className="w-auto h-auto cursor-pointer flex flex-col justify-center items-center gap-2 hover:scale-105 transition-transform duration-200"
                  key={index}
                >
                  <div
                    className={`w-50 h-auto aspect-square rounded-2xl bg-center bg-no-repeat bg-cover hover:border-4 hover:border-[#0A85FF] p-2`}
                    style={{
                      backgroundImage: `url(/Wallpapers/${wallpaper.url}.webp)`,
                    }}
                  ></div>
                  <p className="text-lg ml-5">{wallpaper.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Wallpaper;
