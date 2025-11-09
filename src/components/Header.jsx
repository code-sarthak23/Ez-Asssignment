import React from "react";

export default function Header(){
  return (
    <header className="bg-transparent py-6">
      <nav className="container mx-auto px-4 flex items-left justify-center ">
        <div className="hidden md:flex gap-6 items-left text-sm text-black-300">
          <a href="#hero" className="hover:text-white">Hero</a>
          <a href="#AboutTeam" className="hover:text-white">About Teams</a>
          <a href="#AboutUs" className="hover:text-white">About Us</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#Portfolio" className="hover:text-white">Portfolio</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
        <button className="md:hidden p-2 bg-white/10 rounded">Menu</button>
      </nav>
    </header>
  );
}
