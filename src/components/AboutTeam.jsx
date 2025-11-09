import React from "react";
import {Menu} from "lucide-react";
import Group9 from "../assets/Group 9.svg";
import Group2 from "../assets/Group 2.svg";
import ind from "../assets/ind.svg";
import vfilms from "../assets/VFilms Logo.svg";

{/*const cards = [
  { title: "Services / Film Production", desc: "Short description" },
  { title: "Services / Curation", desc: "Short description" },
  { title: "Portfolio", desc: "Short description" },
  { title: "About Team", desc: "Short description" },
];*/}

export default function AboutTeam(){
  return (
    <section id="AboutTeam" >
       
      <div className="min-h-screen ">
        <nav className="flex justify-between items-center bg-[#FFFBFB59] px-6 py-2 position sticky top-0 z-50">
        <div className="flex items-center space-x-2">
           <img src={vfilms} alt="decorative" className="h-12"/>
        </div>
        <Menu className="text-gray-800 w-6 h-6 cursor-pointer" />
      </nav>
         


      <div className=" flex flex-wrap gap-8 w-300 ">
        <img
          src={Group9}
          alt="Decorative"
          className="pt-[-25px] pl-[30px] w-[620px]"
        /> 
        <img
          src={Group2}
          alt="Decorative"
          className=" pt-80 pl-10 w-[647px] flex items-right gap-3"
          
        />  
        <img
          src={ind}
          alt="Decorative"
          className="absolute -left-0 pl-[-4px] relative pt-0  flex items-left "
          
        /> 
        
          
      
      </div>
      </div>
    </section>
  );
}
