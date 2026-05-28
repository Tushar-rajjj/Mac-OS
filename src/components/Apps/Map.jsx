import React from "react";
import Apple from "../../assets/Icons/Apple.svg";
import { useEffect } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

import { PanelLeft, Search, PanelsTopLeft, CornerUpRight } from "lucide-react";

function Map() {
  let Latitude, Longitude;
  function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        Latitude = position.coords.latitude;
        Longitude = position.coords.longitude;
        console.log("Latitude: " + Latitude + " Longitude: " + Longitude);
      });
    } else {
      console.log("Geolocation is not supported by this browser.");
    }
  }

  getLocation();

  const containerStyle = {
    width: "100%",
    height: "100vh",
  };

  const center = {
    lat: Latitude || 23.344101,
    lng: Longitude || 85.309563,
  };

  return (
    <div className="w-full h-full rounded-2xl flex justify-start items-center">
      <div className="Left  font-sherif  w-1/7 h-full p-3 gap-7 flex items-start flex-col justify-start bg-linear-to-r from-[#1C232B] to-[#1C222A]">
        <div className="top w-full h-auto p-2 text-[#FFFFFF] flex items-center justify-between gap-x-1">
          <div className="w-auto h-auto flex items-center justify-center gap-x-1">
            <img src={Apple} alt="Apple" />
            <h3 className="text-2xl font-base">Maps</h3>
          </div>
          <PanelLeft />
        </div>
        <div className="bottom w-full h-auto gap-2 text-[#FFFFFF] flex items-start flex-col justify-center gap-x-1">
          <div className="Search w-full h-auto cursor-pointer flex items-center justify-start rounded-xl p-2 hover:bg-[#393b3d40] gap-x-3">
            <Search
              className="w-auto h-full aspect-square rounded-md p-1.5 bg-[#343941]"
              size={20}
            />
            <h3 className="text-xl font-medium">Search</h3>
          </div>
          <div className="Guides w-full h-auto cursor-pointer flex items-center justify-start rounded-xl p-2 hover:bg-[#393b3d40] gap-x-3">
            <PanelsTopLeft
              className="w-auto h-full aspect-square rounded-md p-1.5 bg-[#343941]"
              size={20}
            />
            <h3 className="text-xl font-medium">Guides</h3>
          </div>
          <div className="Directions w-full h-auto cursor-pointer flex items-center justify-start rounded-xl p-2 hover:bg-[#393b3d40] gap-x-3">
            <CornerUpRight
              className="w-auto h-full aspect-square rounded-md p-1.5 bg-[#343941]"
              size={20}
            />
            <h3 className="text-xl font-medium">Directions</h3>
          </div>
        </div>
      </div>
      <div
        className="Right bg-[#ffffff34] backdrop-blur-2xl w-full h-full"
        id="map"
      >
        {
          <LoadScript
            googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
          >
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={12}
            >
              {/* <Marker position={center} /> */}
            </GoogleMap>
          </LoadScript>
        }
      </div>
    </div>
  );
}

export default Map;
