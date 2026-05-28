import { useState, useRef } from "react";

import AppStore from "../../assets/App-icons/App-store.svg";
import Calendar from "../../assets/App-icons/Calendar.svg";
import Contacts from "../../assets/App-icons/Contacts.svg";
import FaceTime from "../../assets/App-icons/Face-time.svg";
import Finder from "../../assets/App-icons/Finder.svg";
import Maps from "../../assets/App-icons/Maps.svg";
import Messages from "../../assets/App-icons/Messages.svg";
import Music from "../../assets/App-icons/Music.svg";
import Notes from "../../assets/App-icons/Notes.svg";
import Pages from "../../assets/App-icons/Pages.svg";
import Photos from "../../assets/App-icons/Photos.svg";
import Safari from "../../assets/App-icons/Safari.svg";
import Settings from "../../assets/App-icons/Settings.svg";
import Trash from "../../assets/App-icons/Trash.svg";
import Folder from "../../assets/App-icons/Folder.svg";

import DockCard from "./DockCard.jsx";

function Dock() {
  const dockRef = useRef(null);
  const iconRefs = useRef([]);

  const [apps, setApps] = useState([
    {
      name: "App-store",
      img: AppStore,
      link: "https://www.apple.com/app-store/",
    },
    {
      name: "Calendar",
      img: Calendar,
      link: "https://www.apple.com/icloud/calendar/",
    },
    {
      name: "Contacts",
      img: Contacts,
      link: "https://www.apple.com/icloud/contacts/",
    },
    {
      name: "FaceTime",
      img: FaceTime,
      link: "https://www.apple.com/facetime/",
    },
    {
      name: "Finder",
      img: Finder,
      link: "https://support.apple.com/macos/finder",
    },
    {
      name: "Maps",
      img: Maps,
      link: "https://www.apple.com/maps/",
    },
    {
      name: "Messages",
      img: Messages,
      link: "https://www.apple.com/messages/",
    },
    {
      name: "Music",
      img: Music,
      link: "https://www.apple.com/apple-music/",
    },
    {
      name: "Notes",
      img: Notes,
      link: "https://www.apple.com/icloud/notes/",
    },
    {
      name: "Pages",
      img: Pages,
      link: "https://www.apple.com/pages/",
    },
    {
      name: "Photos",
      img: Photos,
      link: "https://www.apple.com/photos/",
    },
    {
      name: "Safari",
      img: Safari,
      link: "https://www.apple.com/safari/",
    },
    {
      name: "Settings",
      img: Settings,
      link: "https://support.apple.com/settings",
    },
    {
      name: "Folder",
      img: Folder,
      link: "https://support.apple.com/folder",
    },
    {
      name: "Trash",
      img: Trash,
      link: "https://support.apple.com/trash",
    },
  ]);

  const handleMouseMove = (e) => {
    const dockRect = dockRef.current.getBoundingClientRect();
    const mouseX = e.clientX - dockRect.left;
    dockRef.current.style.scale =
      1.05 + Math.exp(-((mouseX - dockRect.width / 2) ** 2) / 20000) * 0.1;
    // console.log(e.clientX, dockRect)
    iconRefs.current.forEach((icon) => {
      if (!icon) return;

      const { left, width } = icon.getBoundingClientRect();
      const iconCenter = left - dockRect.left + width / 2;

      const distance = Math.abs(mouseX - iconCenter);

      // Gaussian falloff (same logic as your text hover)
      const intensity = Math.exp(-(distance ** 1.8) / 2000); // adjust falloff here

      const scale = 1 + intensity * 0.8; // adjust strength here

      icon.style.transform = `scale(${scale}) translateY(${-intensity * 15}px)`;
      icon.style.padding = `${intensity * 4}px`;
    });
  };

  const handleMouseLeave = () => {
    iconRefs.current.forEach((icon) => {
      if (!icon) return;
      icon.style.transform = "scale(1) translateY(0)";
    });
    dockRef.current.style.scale = 1;
  };

  return (
    <div
      ref={dockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-auto px-4 rounded-2xl h-full gap-x-2 flex items-center justify-center bg-[#ffffff1a] backdrop-blur-2xl border border-[#ffffff33]"
    >
      {apps.map((app, indx) => {
        return (
          <DockCard
            ref={(el) => (iconRefs.current[indx] = el)}
            key={indx}
            name={app.name}
            link={app.link}
            img={app.img}
          />
        );
      })}
    </div>
  );
}

export default Dock;
