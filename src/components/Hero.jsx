
import HeroMandala from '../assets/Hero Mandala.svg';
import Vfilms from '../assets/VFilms Logo.svg';
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[url('')] bg-cover bg-center overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 min-h-screen flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-center">

          {/* LEFT: decorative mandala + logo */}
          <div className="relative flex items-center justify-center py-12">
            {/* decorative mandala - absolute behind logo */}
            <img
              src={HeroMandala}
              alt="img"
              className="absolute left-0 -translate-x-6 w-80 md:w-[520px] opacity-25 pointer-events-none"
            />

            {/* main logo */}
            <div className="relative z-10 flex items-center gap-3">
              <img
                src={Vfilms}
                alt="img"
              
              />
             
            </div>
          </div>

          {/* RIGHT: framed script heading, tagline, small text box */}
          <div className="flex flex-col items-start md:items-center lg:items-start gap-6 py-12">
            {/* framed script heading */}
           
              <h2 className="font-island text-[90px] text-[#0F3255] text-center md:text-left wrap-around">
                Varnan is where stories find <span> their voice and form</span>
              </h2>
            

            {/* small centered tagline */}
            <p className="text-orange-500 text-lg justify-center tracking-wider">Films · Brands · Art</p>

            {/* small bordered intro box */}
            <div className="font-instrument mt-4 max-w-md p-4 text-sm text-[#252729] shadow-sm">
              Since 2009, V’ve been telling stories - stories of people, their journeys, and the places that shape them.
              Some begin in polished boardrooms, others in humble village squares. But every story starts the same way - by listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what truly matters.
               V doesn’t just tell stories - V honors them.
            </div>

          
        
          </div>
        </div>
      </div>
    </section>
  );
}
