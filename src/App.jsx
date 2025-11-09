import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServicesGrid from "./components/ServicesGrid";
import ContactForm from "./components/ContactForm";
import AboutTeam from "./components/AboutTeam";   
import Portfolio from "./components/Portfolio";
import AboutUs from "./components/AboutUs"; 


export default function App(){
  return (
    <div className="min-h-screen flex items-right flex-col bg-[#ff9d7d,60] ">
      <Header />
      <main className="flex-1 container mx-auto px-2 py-8">
        <Hero />
        <AboutTeam />
        <ServicesGrid />
        <Portfolio />
        <AboutUs />
        
        <div className="mt-16">
          <ContactForm />
        </div>
      </main>
      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        © {new Date().getFullYear()} EZ Labs — Demo Implementation
      </footer>
    </div>
  );
}
