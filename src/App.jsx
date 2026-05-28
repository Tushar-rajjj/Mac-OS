import StatusBar from "./components/StatusBarTop/StatusBar.jsx";
import "./App.css";
import Dock from "./components/dockComponent/Dock";
import Center from "./components/center/Center.jsx";
import Widegt from "./components/widegt/Widegt.jsx";
import { useEffect, useState } from "react";
// import image from "../src/assets/Wallpapers/Dark.webp";
// import img from "../public/Wallpapers/Dark.webp";
function App() {
  const [activeBg, setActiveBg] = useState("Dark");
  const [displayDock, setDisplayDock] = useState("flex");
  const [displayApp, setDisplayApp] = useState(true);
  const [displayWindow, setDisplayWindow] = useState("none");
  const [displayControlPanel, setDisplayControlPanel] = useState("none");
  const [displayPortfolio, setDisplayPortfolio] = useState("hidden");
  const [clockWidget, setClockWidget] = useState(false);
  const [calendarWidget, setCalendarWidget] = useState(false);
  const [weatherWidget, setWeatherWidget] = useState(false);
  const [imageWidget, setImageWidget] = useState(false);
  const [reminderWidget, setReminderWidget] = useState(false);
  const [batteryWidget, setBatteryWidget] = useState(false);
  const [brightness, setBrightness] = useState(100);

  const [cleanUp, setCleanUp] = useState(false);
  useEffect(() => {
    // const handleContextMenu = (e) => {
    //   e.preventDefault();
    // };
    // window.addEventListener("contextmenu", handleContextMenu);
    // return () => {
    //   window.removeEventListener("contextmenu", handleContextMenu);
    // };
  }, [activeBg, displayApp, displayWindow, displayControlPanel, brightness]);

  function openFullscreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      /* Safari */
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      /* IE11 */
      elem.msRequestFullscreen();
    }
  }

  /* Function to exit full screen */
  function closeFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      /* Safari */
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      /* IE11 */
      document.msExitFullscreen();
    }
  }

  document.addEventListener("keydown", function (e) {
    console.log("clicked");
    if (e.key === "f") {
      e.preventDefault();
      if (!document.fullscreenElement) {
        openFullscreen();
      } else {
        closeFullscreen();
      }
    }
  });

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
      }}
      className={`main bg-center bg-no-repeat bg-cover w-full h-screen relative flex-col flex items-start justify-start no-scrollbar overflow-y-auto select-none`}
      style={{
        backgroundImage: `url(/Mac-OS/Wallpapers/Dark.webp)`,
        opacity: brightness / 100,
        transition: "opacity 0.3s ease-in-out",
      }}
    >
      {!cleanUp && (
        <div className="w-full h-screen relative shrink-0 flex-col flex items-center justify-between">
          <div className="top w-full h-[10vh] fixed top-0">
            <StatusBar
              displayControlPanel={displayControlPanel}
              setDisplayControlPanel={setDisplayControlPanel}
              displayWindow={displayWindow}
              setDisplayWindow={setDisplayWindow}
              displayDock={displayDock}
              setDisplayDock={setDisplayDock}
              displayPortfolio={displayPortfolio}
              setDisplayPortfolio={setDisplayPortfolio}
            />
          </div>
          <div className="middle w-full h-[96vh] flex flex-col absolute top-7">
            <Center
              setDisplayApp={setDisplayApp}
              activeBg={activeBg}
              setActiveBg={setActiveBg}
              displayControlPanel={displayControlPanel}
              setDisplayControlPanel={setDisplayControlPanel}
              displayWindow={displayWindow}
              setDisplayWindow={setDisplayWindow}
              setCleanUp={setCleanUp}
              displayDock={displayDock}
              setDisplayDock={setDisplayDock}
              displayPortfolio={displayPortfolio}
              setDisplayPortfolio={setDisplayPortfolio}
              clockWidget={clockWidget}
              setClockWidget={setClockWidget}
              calendarWidget={calendarWidget}
              setCalendarWidget={setCalendarWidget}
              weatherWidget={weatherWidget}
              setWeatherWidget={setWeatherWidget}
              imageWidget={imageWidget}
              setImageWidget={setImageWidget}
              reminderWidget={reminderWidget}
              setReminderWidget={setReminderWidget}
              batteryWidget={batteryWidget}
              setBatteryWidget={setBatteryWidget}
              brightness={brightness}
              setBrightness={setBrightness}
            />
            <div
              className={`bottom w-full h-20 ${displayDock} justify-center items-center fixed bottom-3`}
            >
              <Dock />
            </div>
          </div>
        </div>
      )}
      {displayApp && !cleanUp && (
        <div className="w-full h-screen relative shrink-0">
          <Widegt
            clockWidget={clockWidget}
            calendarWidget={calendarWidget}
            setClockWidget={setClockWidget}
            setCalendarWidget={setCalendarWidget}
            imageWidget={imageWidget}
            setImageWidget={setImageWidget}
            reminderWidget={reminderWidget}
            setReminderWidget={setReminderWidget}
            batteryWidget={batteryWidget}
            setBatteryWidget={setBatteryWidget}
          />
        </div>
      )}
      {cleanUp && (
        <div className="w-full h-screen relative shrink-0 flex justify-center items-center">
          <img
            className="w-[40%] h-full object-cover object-center"
            src="https://i.pinimg.com/736x/2a/2f/a0/2a2fa0db3179d4b4ec39d1a8a1eeda7d.jpg"
            alt="https://i.pinimg.com/736x/79/a2/7f/79a27fcd6e90c381ad4dcee7cce5453d.jpg"
          />
        </div>
      )}
    </div>
  );
}

export default App;
