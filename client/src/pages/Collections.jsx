import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Collections = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const collections = [
        {
            id: 1,
            title: "Bridal & Eternal",
            description: "Symbols of commitment, meticulously handcrafted with the finest diamonds. For your most cherished moments.",
            image: "/solitaire_diamond_ring.png",
            link: "/collections/bridal",
            tag: "The Signature"
        },
        {
            id: 2,
            title: "Heritage Gold",
            description: "Vintage-inspired designs that honor the rich tapestry of time. A legacy of artistry that defies the fleeting nature of trends.",
            image: "/heritage_collection_gold.png",
            link: "/collections/heritage",
            tag: "Timeless"
        },
        {
            id: 3,
            title: "Modern Minimalist",
            description: "Clean lines and bold geometric patterns. Contemporary elegance that resonates with your personal narrative.",
            image: "/modern_collection_earrings.png",
            link: "/collections/modern",
            tag: "Avant-Garde"
        }
    ];

    return (
        <div className="min-h-screen bg-white text-black font-roboto overflow-x-hidden animate-fade-in">
            {/* Hero Section */}
            <section className="bg-black text-white pt-32 pb-24 px-8 text-center">
                <div className="max-w-4xl mx-auto">
                    <span className="text-[#c5a35d] uppercase tracking-[0.5em] text-xs font-bold mb-6 block animate-slide-up">
                        Curated Masterpieces
                    </span>
                    <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter uppercase animate-slide-up">
                        Our <span className="text-[#c5a35d]">Collections</span>
                    </h1>
                    <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto animate-fade-in-delayed">
                        Each collection tells a unique story. From the timeless allure of the past to the 
                        vibrant energy of the future, discover the artistry that defines Sellora.
                    </p>
                </div>
            </section>

            {/* Grid Section */}
            <main className="max-w-7xl mx-auto px-8 py-32 space-y-48">
                {collections.map((collection, index) => (
                    <div key={collection.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20 group`}>
                        {/* Image Column */}
                        <div className="flex-1 w-full overflow-hidden rounded-3xl shadow-2xl relative">
                            <div className="absolute inset-x-0 bottom-0 p-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between">
                                <span className="text-white text-xs font-bold uppercase tracking-[0.3em]">{collection.tag}</span>
                                <div className="w-12 h-[1px] bg-[#c5a35d]"></div>
                            </div>
                            <img 
                                src={collection.image} 
                                alt={collection.title} 
                                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Text Column */}
                        <div className="flex-1 space-y-8">
                            <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">{collection.title}</h2>
                            <p className="text-gray-500 text-lg md:text-xl font-light leading-relaxed italic">"{collection.description}"</p>
                            <div className="pt-8">
                                <Link to={collection.link} className="relative inline-block py-4 pr-16 group/link overflow-hidden transition-all duration-300">
                                    <span className="relative z-10 text-xs font-black uppercase tracking-[0.4em] group-hover/link:text-[#c5a35d]">Explore Full Series</span>
                                    <div className="absolute bottom-4 left-0 w-8 h-[2px] bg-[#c5a35d] group-hover/link:w-24 transition-all duration-500"></div>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 opacity-0 group-hover/link:translate-x-0 group-hover/link:opacity-100 transition-all duration-500">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c5a35d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </main>

            {/* Closing Section */}
            <section className="bg-black text-white py-48 text-center px-8 relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-[50vh] h-[50vh] bg-[#c5a35d] rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="relative z-10 max-w-4xl mx-auto space-y-12">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase italic leading-tight">Looking for something <br/>more Personal?</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg uppercase tracking-widest leading-loose">While our collections define our style, your vision defines our mission. Collaborate with our artisans on a truly unique commission.</p>
                    <Link to="/atelier" className="inline-block bg-white text-black hover:bg-[#c5a35d] hover:text-white px-14 py-5 uppercase font-black tracking-widest text-xs transition-all duration-500 transform hover:scale-105 rounded-sm">
                        Design Bespoke Together
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default Collections;
