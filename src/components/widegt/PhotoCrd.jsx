import React from "react";
import Photo from "../../assets/images/Photo.jpg";

function PhotoCrd(props) {
  return (
    <div
      className={`${props.style ? props.style : "w-[80%] h-[40%]"} rounded-2xl`}
    >
      <img
        className="w-full h-full object-cover rounded-2xl"
        src={Photo}
        alt=""
      />
    </div>
  );
}

export default PhotoCrd;
