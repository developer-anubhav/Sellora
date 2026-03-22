import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const CustomDesign = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const steps = [
        {
            number: "01",
            title: "Private Consultation",
            description: "Begin with a personal dialogue. We discuss your inspirations, stone preferences, and the unique narrative you wish to articulate.",
            image: "/diamond_charcoal.png"
        },
        {
            number: "02",
            title: "Artisanal Sketching",
            description: "Our designers translate your vision into hand-drawn sketches, capturing the essence of the piece before a single grain of gold is melted.",
            image: "/jewelry_sketching_process.png"
        },
        {
            number: "03",
            title: "Precision Modeling",
            description: "Using cutting-edge 3D CAD technology, we refine every microscopic detail to ensure structural perfection and absolute symmetry.",
            image: "/jewelry_3d_cad_model.png"
        },
        {
            number: "04",
            title: "Master Handcrafting",
            description: "The final manifestation. Our master artisans hand-forge and set each stone in our private atelier, bringing your legacy to life.",
            image: "/atelier_workbench_wide.png"
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-roboto overflow-x-hidden animate-fade-in">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="/jewelry_3d_cad_model.png" 
                        alt="Custom Design Hero" 
                        className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-[3s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-[#0a0a0a]"></div>
                </div>

                <div className="relative z-10 text-center max-w-5xl px-8">
                    <span className="text-[#c5a35d] uppercase tracking-[0.6em] text-[10px] font-black mb-8 block animate-slide-up">
                        Your Vision, Our Mastery
                    </span>
                    <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter uppercase italic leading-none animate-slide-up">
                        BESPOKE <br/><span className="text-[#c5a35d]">JOURNEY</span>
                    </h1>
                    <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto animate-fade-in-delayed italic">
                        "Luxury is the freedom of choice. At Sellora, we don't just create jewelry; 
                        we materialize legacies."
                    </p>
                </div>
            </section>

            {/* The Process Grid */}
            <main className="max-w-7xl mx-auto px-8 py-32 space-y-32">
                {steps.map((step, index) => (
                    <div key={step.number} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-24 relative group`}>
                        {/* Huge Background Number */}
                        <div className={`absolute top-0 ${index % 2 === 0 ? 'left-0' : 'right-0'} text-[30vh] font-black text-white/[0.03] pointer-events-none select-none italic leading-none -translate-y-1/2`}>
                            {step.number}
                        </div>
                        
                        {/* Image Frame */}
                        <div className="flex-1 w-full overflow-hidden rounded-[2rem] shadow-2xl relative">
                            <img 
                                src={step.image} 
                                alt={step.title} 
                                className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 border border-white/5 rounded-[2rem]"></div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-8 z-10">
                            <span className="text-[#c5a35d] font-black text-xs uppercase tracking-widest">{step.number} — The Phase</span>
                            <h2 className="text-4xl md:text-6xl font-bold tracking-tight uppercase italic">{step.title}</h2>
                            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">{step.description}</p>
                            <div className="w-12 h-1 bg-[#c5a35d]/30 group-hover:w-24 group-hover:bg-[#c5a35d] transition-all duration-500"></div>
                        </div>
                    </div>
                ))}
            </main>

            {/* Call to Action Layer */}
            <section className="bg-[#050505] text-white py-48 relative overflow-hidden">
                {/* Background Tech Image */}
                <div className="absolute inset-x-0 top-0 bottom-0 z-0">
                    <img 
                        src="/jewelry_3d_cad_model.png" 
                        alt="Digital Craftsmanship Background" 
                        className="w-full h-full object-cover opacity-20 grayscale brightness-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-8 text-center space-y-12">
                   <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">Ready to <br/><span className="text-[#c5a35d]">Commence?</span></h2>
                   <p className="text-gray-400 max-w-2xl mx-auto text-lg uppercase tracking-widest leading-loose">The first sketch is waiting to be drawn. Let us bring your vision into existence.</p>
                   <Link to="/inquiry" className="inline-block bg-[#c5a35d] text-black px-16 py-6 uppercase font-black tracking-widest text-xs transition-all hover:bg-white transform hover:scale-105 rounded-sm">
                      Start Your Custom Design
                   </Link>
                </div>
            </section>

        </div>
    );
};

export default CustomDesign;
