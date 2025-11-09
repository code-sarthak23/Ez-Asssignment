import React from "react";
import { Menu } from "lucide-react";
import vector from "../assets/vector 5.svg";
import vfilms from "../assets/VFilms Logo.svg";
import frame30 from "../assets/f30.png";
import frame31 from "../assets/f31.png";
import frame32 from "../assets/f32.png";
import frame34 from "../assets/frame 34.svg";



export default function services() {
  return (
    <section id="services">
    <div className="relative min-h-screen ">
      {/* Navbar */}
      <nav className="flex justify-between items-center bg-[#FFFBFB59] px-6 py-2 position sticky top-0 z-50">
        <div className="flex items-center space-x-2">
           <img src={vfilms} alt="decorative" className="h-12"/>
        </div>
        <Menu className="text-gray-800 w-6 h-6 cursor-pointer" />
      </nav>

      {/* Heading */}
      <div className="text-center mt-6">
        <h2 className="text-4xl  text-gray-800 font-halant">
          The storyboard reveals the breadth of our craft.
        </h2>
        <img src={vector} alt="decorative" className="mx-auto mt-5 w-70 h-30"/>
        
      </div>

      {/* Service Cards */}
      <div className="flex justify-center gap-12 mt-12 flex-wrap px-6">
        {/* Card 1 */}
        <div className="relative w-64 transform rotate-[5deg]">
          {/* Tape */}
          <div className="absolute -top-4 left-8 w-24 h-4 bg-[#9e7b7bb3] rotate-[-8deg] shadow-md"></div>

          {/* Card */}
          <div className="bg-white shadow-lg rounded-md border border-gray-300 overflow-hidden">
            <img
              src={frame30}
              alt="Film Production"
              className="w-full h-72 object-cover"
              
            />
            <div className="p-3 text-center font-medium text-gray-800">
              Film Production
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative w-64 transform rotate-[1deg] ">
          <div className="absolute -top-4 left-10 w-24 h-4 bg--[#9e7b7bb3] rotate-6 shadow-md"></div>
          <div className="bg-white shadow-lg rounded-md border border-gray-300 overflow-hidden">
            <img
              src={frame31}
              alt="Branding"
              className="w-full h-72 object-cover"
              
            />
            <div className="p-3 text-center font-medium text-gray-800">
              Branding
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="relative w-64 transform rotate-[-3deg]">
          <div className="absolute -top-4 right-8 w-24 h-4 bg-[#9e7b7bb3] rotate-6 shadow-md"></div>
          <div className="bg-white shadow-lg rounded-md border border-gray-300 overflow-hidden">
            <img
              src={frame32}
              alt="Art Curation"
              className="w-full h-72 object-cover"
            />
            <div className="p-3 text-center font-medium text-gray-800">
              Art Curation
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border pattern */}
       <div className="absolute bottom-0 left-0 w-full pointer-events-none">
       <img
              src={frame34}
              alt="footer decorative"
              className="w-full object-contain"
            />
      </div>
    </div>
    </section>
  );
  
}
