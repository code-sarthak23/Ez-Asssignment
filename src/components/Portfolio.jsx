// src/components/Portfolio.jsx
import React, { useState } from "react";
import { Menu, ChevronLeft, ChevronRight } from "lucide-react";
import vfilms from "../assets/VFilms Logo.svg";    

export default function Portfolio() {
  // ====== STEP 1: Add your video links here ======
  const videos = [
     "https://www.youtube.com/embed/O_MQr4lHm0c?si=ejGzRnK0l1xU2FxI" ,
    "https://www.youtube.com/embed/UwGSgJytufY?si=h9-Yilbm7PiFi57p" ,
    "https://www.youtube.com/embed/Tuw8hxrFBH8?si=hIqzO6cxPFNond3i" ,
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // ====== STEP 2: Navigation logic ======
  const prevVideo = () =>
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  const nextVideo = () =>
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));

  return (

    <div id="Portfolio" className="min-h-screen ">
      {/* Navbar */}
      <nav className="flex justify-between items-center bg-[#FFFBFB59] px-8 py-4 position sticky top-0 z-50">
        <div className="flex items-center space-x-2">
         <img src={vfilms} alt="decorative" className="h-12"/>
        </div>
        <Menu className="text-gray-800 w-6 h-6 cursor-pointer" />
      </nav>

      {/* Main Section */}
      <section  className="flex flex-col items-center mt-8 px-4">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-5xl md:text-5xl text-[#252729] font-halant">
            The Highlight Reel
          </h2>
           <p className="text-[#252729] mt-2 text-sm md:text-base font-Instrument">
            Watch the magic we’ve captured.
          </p>
        </div>

        {/* Film Frame Container */}
        <div className="relative mt-10 border-4 border-blue-400 rounded-lg p-4 bg-white shadow-lg w-[90%] max-w-3xl flex items-center justify-center">
          {/* Left Arrow */}
          <button
            onClick={prevVideo}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-100 p-2 rounded-full hover:bg-gray-200 shadow-md transition"
          >
            <ChevronLeft className="w-5 h-5 text-purple-700" />
          </button>

          {/* Video Frame */}
          <div className="relative bg-gray-200 w-full h-[360px] md:h-[420px] flex justify-center items-center border-[10px] border-gray-300 rounded-xl overflow-hidden">
            {/* Film Strip Effect */}
            <div className="absolute inset-0 grid grid-cols-8 gap-2 p-2 opacity-30 pointer-events-none">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="w-full h-3 bg-gray-400 rounded-sm mx-auto"
                ></div>
              ))}
            </div>

            {/* ====== STEP 3: Active video displayed here ====== */}
            <iframe
              src={videos[currentIndex]}
              title="Highlight Reel"
              frameBorder="0"
              allowFullScreen
              className="w-full h-full object-cover"
            ></iframe>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextVideo}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-100 p-2 rounded-full hover:bg-gray-200 shadow-md transition"
          >
            <ChevronRight className="w-5 h-5 text-purple-700" />
          </button>
        </div>
      </section>

      {/* Decorative Elements */}
      <div className="absolute left-4 bottom-12 opacity-40">
        {/* ====== STEP 4: Add your decorative left image here ====== */}
        <img
          src="YOUR_LEFT_DECORATIVE_IMAGE_LINK"
          alt="decor"
          className="w-32 md:w-40 opacity-70"
        />
      </div>

      <div className="absolute right-0 bottom-0 opacity-40">
        {/* ====== STEP 5: Add your decorative right image here ====== */}
        <img
          src="YOUR_RIGHT_DECORATIVE_IMAGE_LINK"
          alt="decor"
          className="w-48 md:w-56"
        />
      </div>
    </div>
  );
}
