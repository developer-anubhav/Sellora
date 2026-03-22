import React, { useEffect } from 'react';

const Atelier = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-roboto overflow-x-hidden animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/atelier_workbench_wide.png" 
            alt="The Atelier Workbench" 
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-[#0a0a0a]"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl px-8">
          <span className="text-[#c5a35d] uppercase tracking-[0.5em] text-xs font-bold mb-8 block animate-slide-up">
            Inside the Sanctuary
          </span>
          <h1 className="text-6xl md:text-9xl font-black mb-8 leading-none tracking-tighter animate-slide-up uppercase italic">
            THE <span className="text-[#c5a35d]">ATELIER</span>
          </h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto animate-fade-in-delayed">
            Where raw elements are transformed through centuries-old techniques and modern precision. 
            A space dedicated to the silent, meticulous pursuit of perfection.
          </p>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
            <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-[#c5a35d] to-transparent"></div>
        </div>
      </section>

      {/* The Craftsmanship Section */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <header>
              <h2 className="text-[#c5a35d] uppercase tracking-[0.3em] text-xs font-bold mb-4">Precision Mastery</h2>
              <h3 className="text-5xl font-bold tracking-tight leading-tight uppercase">Tools of <br/>the Trade</h3>
            </header>
            
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Our atelier houses a blend of heritage hand tools preserved for generations and cutting-edge 
              microscopic technology. Each piece of equipment serves a Singular purpose: to bridge the gap 
              between human imagination and physical reality.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-white font-bold mb-2 uppercase text-sm tracking-widest">Hand Forging</h4>
                <p className="text-gray-500 text-sm italic">Traditional techniques for structural integrity.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 uppercase text-sm tracking-widest">Macro-Setting</h4>
                <p className="text-gray-500 text-sm italic">Microscopic precision for flawless gemstone placement.</p>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#c5a35d] to-transparent opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-2xl"></div>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                    src="/jewelry_sketching_process.png" 
                    alt="Jewelry Sketching Process" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Carousel / Quote Area */}
      <section className="bg-white text-black py-40 overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden whitespace-nowrap text-[30vh] font-black leading-none flex items-center italic">
            CRAFTSMANSHIP CRAFTSMANSHIP CRAFTSMANSHIP
         </div>
         
         <div className="max-w-5xl mx-auto px-8 relative z-10 text-center">
            <h2 className="text-7xl font-black mb-12 tracking-tighter uppercase italic leading-[0.8] opacity-10">THE <br/>ETHOS</h2>
            <p className="text-3xl md:text-5xl font-medium leading-tight tracking-tight mb-16 italic">
              "We don't just manufacture; we <span className="bg-[#c5a35d] px-4 text-white">manifest</span>. Every stroke of the file is a testament to our commitment to eternal beauty."
            </p>
            <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-[1px] bg-black/20"></div>
                <span className="text-[#c5a35d] font-black uppercase tracking-[0.4em] text-xs">The Lead Artisan</span>
                <div className="w-12 h-[1px] bg-black/20"></div>
            </div>
         </div>
      </section>

      {/* Master Artisans Section */}
      <section className="py-32 px-8 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-24">
          <div className="flex-1 order-2 md:order-1">
             <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/diamond_charcoal.png" 
                  alt="Precision Digital Modeling" 
                  className="w-full h-full object-cover"
                />
             </div>
          </div>
          <div className="flex-1 order-1 md:order-2 space-y-8">
            <span className="text-[#c5a35d] uppercase tracking-[0.4em] text-xs font-bold">The Human Element</span>
            <h2 className="text-5xl font-bold tracking-tighter uppercase italic">Guided by <br/>Mastery</h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              True luxury cannot be automated. Our artisans are the heartbeat of Sellora. 
              Each master artisan spends decades perfecting a single discipline—from the 
              delicate art of micro-pave setting to the structural science of alloy casting.
            </p>
            <div className="space-y-6 pt-4">
               <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full border border-[#c5a35d]/30 flex items-center justify-center flex-shrink-0 text-[#c5a35d] font-bold">1</div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-sm mb-1">Dedication</h4>
                    <p className="text-gray-500 text-sm">Over 1,000 hours of labor for a single masterpiece component.</p>
                  </div>
               </div>
               <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full border border-[#c5a35d]/30 flex items-center justify-center flex-shrink-0 text-[#c5a35d] font-bold">2</div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-sm mb-1">Legacy</h4>
                    <p className="text-gray-500 text-sm">Secrets of the trade passed down through generations since 19th-century workshops.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA / Contact Integration */}
      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto border border-white/10 p-16 rounded-[4rem] text-center bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm">
            <h2 className="text-4xl font-bold mb-8 uppercase tracking-widest">Visit the Workshop</h2>
            <p className="text-gray-400 mb-12 text-lg font-light leading-loose uppercase tracking-[0.2em]">Our private atelier is available for consultation by appointment only. Experience the birth of your legacy firsthand.</p>
            <button className="relative overflow-hidden group bg-transparent border border-[#c5a35d] text-[#c5a35d] px-12 py-5 uppercase font-black tracking-widest text-xs rounded-full transition-all duration-500 hover:text-black">
                <span className="relative z-10">Request Private Access</span>
                <div className="absolute inset-0 bg-[#c5a35d] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
        </div>
      </section>

    </div>
  );
};

export default Atelier;
