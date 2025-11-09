// src/components/AboutUs.jsx
import React from "react";
import { Menu } from "lucide-react";
import object from "../assets/OBJECTS.png";
import group from "../assets/Group 10.png";
import vfilms from "../assets/VFilms Logo.svg";


export default function AboutUs() {
  return (
    <div id="AboutUs" className="min-h-screen  font-sans">
      {/* Navbar */}
       <nav className="flex justify-between items-center bg-[#FFFBFB59] px-6 py-2 position sticky top-0 z-50">
              <div className="flex items-center space-x-2">
                 <img src={vfilms} alt="decorative" className="h-12"/>
              </div>
              <Menu className="text-gray-800 w-6 h-6 cursor-pointer" />
            </nav>

      {/* Main container */}
      <div className="max-w-10xl  px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* LEFT: heading, links, stats */}
          <div>
            <h2 className=" text-[40px] text-[#252729] font-halant mb-4 mt-40">
              A montage of familiar faces and names.
            </h2>

            <div className=" container space-y-1 text-[18px] text-[#252729] text-center font-instrument text-base leading-relaxed">
              <p className="">
                Some stories come from the biggest names.</p>
                <p className="text-center">Others begin with bold, rising voices.</p> 
                <p className="text-center">We’ve been fortunate to walk alongside both – listening, creating,
                and building stories that matter.
              </p>
            </div>

            {/* Stats cards */}
            <div className="flex flex-wrap gap-6 mt-10">
              <div className="bg-[#fff8e1] shadow-md w-28 h-28 rounded-md flex flex-col justify-center items-center transform -rotate-3">
                <h3 className="text-2xl font-bold text-gray-800">85+</h3>
                <p className="text-sm text-gray-600 mt-1">Projects</p>
              </div>

              <div className="bg-[#fff8e1] shadow-md w-28 h-28 rounded-md flex flex-col justify-center items-center transform rotate-2">
                <h3 className="text-2xl font-bold text-gray-800">50+</h3>
                <p className="text-sm text-gray-600 mt-1">Happy Clients</p>
              </div>

              <div className="bg-[#fff8e1] shadow-md w-28 h-28 rounded-md flex flex-col justify-center items-center transform -rotate-2">
                <h3 className="text-2xl font-bold text-gray-800">10+</h3>
                <p className="text-sm text-gray-600 mt-1">Experts Team</p>
              </div>
            </div>
          </div>

          {/* RIGHT: cursive paragraph + circular logos */}
          <div className="relative">
            <p className=" mt-20 text-6xl md:text-6xl  italic text-[#0F3255] text-centerleading-relaxed font-island">
              Every project is more than just a brief – 
              it’s a new chapter waiting to be written. 
              Together, we’ve crafted tales that inspire, 
              connect, and endure.
            </p>

            {/* decorative illustration and logos */}
            <div className="mt-20  m-0 flex justify-center">
              <div className="w-90 h-90 mr-0 relative">
                {/* background artwork (change src to your image link) */}
                <img
                  src={object}
                  alt="decor"
                  className=" mt-15 w-full h-full object-cover opacity-70 rounded"
                />

                {/* sample logos around circle: replace with your logos */}
                <span className="absolute top-2 mb-20 left-13/2 translate-13/2 text-md text-red-500 font-semibold">
                  <img src={group} alt="logo1" className="relative w-500 h-500  rounded-full opacity-70 p-1 "/>
                </span>
                
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom decorative divider */}
     <div className="">
           </div>
         </div>
  );
}
