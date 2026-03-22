import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-roboto overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center bg-black overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
           <img 
             src="/MainBanner.png" 
             alt="Fine Jewelry Background" 
             className="w-full h-full object-cover opacity-50"
           />
        </div>
        
        {/* Dark Overlay for Text Visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full mt-10">
          <header className="max-w-3xl">
            <h1 className="text-5x md:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tighter drop-shadow-xl uppercase">
              SELLORA <br/><span className="text-[#c5a35d]">ARTISAN <br/>DETAILS</span>
            </h1>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl font-light">
               Where your finest visions meet our master artistry. At Sellora, we create 
               more than just jewelry; we create symbols of your most cherished moments, 
               meticulously handcrafted with unrivaled precision and elegance.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8">
              <Link to="/custom-design" className="bg-[#c5a35d] hover:bg-white text-black font-bold py-5 px-12 transition-all duration-300 transform hover:scale-105 shadow-2xl uppercase tracking-widest text-xs no-underline flex items-center justify-center">
                 Begin Your Custom Design
              </Link>
              <Link to="/collections" className="border border-white/40 hover:border-white text-white font-bold py-5 px-12 transition-all duration-300 backdrop-blur-md uppercase tracking-widest text-xs no-underline hover:text-[#c5a35d] flex items-center justify-center">
                 View Collections
              </Link>
            </div>
          </header>
        </div>
      </section>

      {/* Philosophy Section */}
      <main className="max-w-7xl mx-auto px-8 py-32">
         <div className="mb-20 text-center">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Crafted for the Unforgettable</h2>
            <div className="w-24 h-1 bg-[#c5a35d] mx-auto mb-8"></div>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">From the initial hand-sketched concept to the final stone polish, our artisans oversee every millisecond of the creation process.</p>
         </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
           <div className="group space-y-6 text-center">
              <div className="p-8 border border-gray-100 bg-white group-hover:shadow-2xl transition-all duration-500 rounded-2xl">
                 <h3 className="text-[#c5a35d] font-black text-xs uppercase tracking-widest mb-4">Precision</h3>
                 <h4 className="text-2xl font-bold mb-4">Meticulous Detailing</h4>
                 <p className="text-gray-500 leading-relaxed font-light text-base italic">"Every microscopic detail is scrutinized to ensure a level of excellence that surpasses perfection."</p>
              </div>
           </div>
           <div className="group space-y-6 text-center">
              <div className="p-8 border border-gray-100 bg-white group-hover:shadow-2xl transition-all duration-500 rounded-2xl">
                 <h3 className="text-[#c5a35d] font-black text-xs uppercase tracking-widest mb-4">Personal</h3>
                 <h4 className="text-2xl font-bold mb-4">Bespoke Jewelry</h4>
                 <p className="text-gray-500 leading-relaxed font-light text-base italic">"We translate your individual legacy into a tangible masterpiece that resonates with your personal narrative."</p>
              </div>
           </div>
           <div className="group space-y-6 text-center">
              <div className="p-8 border border-gray-100 bg-white group-hover:shadow-2xl transition-all duration-500 rounded-2xl">
                 <h3 className="text-[#c5a35d] font-black text-xs uppercase tracking-widest mb-4">Heritage</h3>
                 <h4 className="text-2xl font-bold mb-4">Timeless Elegance</h4>
                 <p className="text-gray-500 leading-relaxed font-light text-base italic">"Built to last generations, our pieces embody a legacy of artistry that defies the fleeting nature of trends."</p>
              </div>
           </div>
        </div>
      </main>

      {/* Call to Action */}
      <section className="bg-white py-48 mb-10 overflow-hidden relative">
         <div className="max-w-5xl mx-auto px-8 py-16 bg-black text-white rounded-3xl overflow-hidden relative shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)]">
            {/* Background Tech Image */}
            <div className="absolute inset-0 z-0">
               <img 
                 src="/jewelry_3d_cad_model.png" 
                 alt="Digital Craftsmanship" 
                 className="w-full h-full object-cover opacity-30 grayscale active:grayscale-0 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
            </div>
            
            <div className="relative z-10 text-center">
               <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter uppercase italic">Ready to make something Extraordinary?</h2>
               <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg uppercase tracking-widest leading-loose">The journey to your custom masterpiece begins with a single conversation.</p>
               <Link to="/inquiry" className="bg-[#c5a35d] hover:bg-white text-black font-black py-4 px-14 rounded-full transition-all duration-300 transform hover:scale-110 uppercase tracking-[0.3em] text-xs no-underline flex items-center justify-center mx-auto w-fit">
                  Consult with our Artisans
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}

export default Home;
