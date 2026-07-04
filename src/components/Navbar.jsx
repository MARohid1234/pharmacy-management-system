import React from "react";
import logo from "../assets/logo.png";
import { BsFillSearchHeartFill } from "react-icons/bs";
import { HiMiniBellAlert } from "react-icons/hi2";
import { CiGlobe } from "react-icons/ci";
import rohidImage from "../assets/rohidImage.png";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center w-full p-3 shadow bg-[#97d8d0]/30 fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between w-1/2 p-3">
        <img src={logo} alt="" className="w-25 h-12 rounded-2xl" />
        <div className="flex relative">
          <BsFillSearchHeartFill className="absolute left-4 top-3 " />
          <input
            type="text"
            placeholder="Search"
            className="bg-white w-88 h-10 px-12 rounded-3xl outline-1 outline-[#003034] focus:outline-none focus:ring-1 focus:ring-[#003034] focus:shadow-[0_0_15px_rgba(0,48,52,0.6)]"
          />
        </div>
      </div>
      <div className="w-1/2 p-3 flex justify-end gap-4 ">
        <div className="rounded-3xl border border-gray-400 w-25 p-2 flex gap-1 items-center justify-center">
          <div className="rounded-full bg-[#c5d6d7] w-8 h-8 flex items-center justify-center">
            <HiMiniBellAlert />
          </div>
          <span className="select-none font-semibold ">EN</span>
          <CiGlobe className="text-2xl" />
        </div>

        <div className="flex gap-2 p-1 ">
          <div>
            <img src={rohidImage} alt="" className="w-8 h-8 rounded-full" />
          </div>
          <div className="m-0">
            <h3 className="leading-3 font-medium select-none text-[#003034]/90">MA_rohid</h3>
            <p className="text-[#003034]/60 select-none font-medium">muhammadkha862@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;