import React from "react";
import { BsCalendarDate } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { FaReact,FaJs } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { IoMail } from "react-icons/io5";
import TechnologiesCard from "./TechnologiesCard";
import img from "/Developer.jpeg";
const PortfolioRight = () => {
  return (
    <div className="w-5/6 h-full flex flex-col justify-start items-start p-3">
      <div className="w-full h-[10vh] py-5 flex flex-col justify-start items-start px-4">
        <h1 className="text-2xl font-bold">About Me</h1>
        <p className="">Frontend Developer</p>
      </div>
      <div className="w-full h-[30vh] p-5 flex justify-center items-center bg-[#dedefe] my-4 rounded-2xl border-2 border-gray-300">
        <img 
          src={img}
          alt="Profile Picture"
          className="w-40 h-auto aspect-square rounded-full object-cover mr-4 border-dot border-2 border-gray-400 p-1"
        />
        <div className="ml-4">
          <h3 className="text-2xl font-semibold">
            <span>I'm </span>Tushar Kumar✋
          </h3>
          <p className="text-lg mt-2">
            I'm a passionate Frontend Developer specialized in building
            beautiful and high-performing web applications. With over 5 years of
            experience, I have honed my skills in JavaScript, React.
          </p>
        </div>
      </div>
      <div className="w-full h-[40vh] p-5 flex justify-center items-center gap-5 bg-[#d2d2ff] my-2 rounded-lg border-2 border-gray-300">
        <div className="w-1/3 h-full flex flex-col justify-start items-start">
          <h3 className="text-xl font-normal text-gray-600 text-center">
            Personal Details
          </h3>
          <div className="w-full h-54 bg-[#eaeaff] mt-2 rounded-2xl p-4">
            <div className="px-4 py-2 w-full flex items-center justify-start gap-3">
              <BsCalendarDate />
              <h3 className="text-md font-medium">
                Age: <span className="text-md font-normal">20</span>
              </h3>
            </div>
            <div className="px-4 py-2 w-full flex items-center justify-start gap-3">
              <FaLocationDot />
              <h3 className="text-md font-medium">
                Location:{" "}
                <span className="text-md font-normal">Bihar, India</span>
              </h3>
            </div>
            <div className="px-4 py-2 w-full flex items-center justify-start gap-3">
              <IoMail />
              <h3 className="text-md font-medium">
                Email:{" "}
                <span className="text-md font-normal">
                  kumartushar15112003@gmail.com
                </span>
              </h3>
            </div>
          </div>
        </div>
        <div className="w-1/3 h-full flex flex-col justify-start items-start">
          <h3 className="text-xl font-normal text-gray-600 text-center">
            Technologies I Use
          </h3>
          <div className="w-full h-auto mt-2 rounded-2xl flex flex-wrap justify-start items-start gap-4 p-4">
            <TechnologiesCard name="React" icon={<FaReact className="text-blue-500 text-xl" />}/>
            <TechnologiesCard name="JavaScript" icon={<FaJs className="text-yellow-500 text-xl" />}/>
            <TechnologiesCard name="Tailwind CSS" icon={<RiTailwindCssFill  className="text-orange-500 text-xl" />}/>
          </div>
        </div>
        <div className="w-1/3 h-full flex flex-col justify-start items-start">
          <h3 className="text-xl font-normal text-gray-600 text-center">
            Fun Facts
          </h3>
          <div className="w-full h-54 bg-[#eaeaff] mt-2 rounded-2xl">
            <ul className="list-disc list-inside p-4">
              <li className="mb-2">
                I love sketching and often spend my weekends drawing and creating art.
              </li>
              <li className="mb-2">
                I love tea but when my mother makes it, it's the best tea I've ever had.
              </li>
              <li className="mb-2">
                I love to know about space and astronomy, and I often stargaze to unwind after a long day of coding.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioRight;
