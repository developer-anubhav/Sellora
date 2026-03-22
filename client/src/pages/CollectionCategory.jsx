import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const collectionData = {
  bridal: {
    title: "Bridal & Eternal",
    heroImage: "/solitaire_diamond_ring.png",
    description: "Symbols of commitment, meticulously handcrafted with the finest diamonds. For your most cherished moments.",
    items: [
      { id: 101, name: "Solitaire Platinum Ring", price: "Rs 18,999", image: "/solitaire_diamond_ring.png" },
      { id: 102, name: "Eternity Diamond Band", price: "Rs 16,999", image: "/bridal_eternity_band_diamond.png" },
      { id: 103, name: "Princess Cut Halo", price: "Rs 20,999", image: "/bridal_collection_rings.png" }, // Reusing collection image
    ]
  },
  heritage: {
    title: "Heritage Gold",
    heroImage: "/heritage_collection_gold.png",
    description: "Vintage-inspired designs that honor the rich tapestry of time. A legacy of artistry that defies the fleeting nature of trends.",
    items: [
      { id: 201, name: "Victorian Ruby Pendant", price: "Rs 1,91,000", image: "/heritage_gold_pendant_ruby.png" },
      { id: 202, name: "Gold Filigree Earrings", price: "Rs 1,54,000", image: "/gold_ruby_earrings_drop.png" },
      { id: 203, name: "Royal Crest Brooch", price: "Rs 1,72,000", image: "/heritage_collection_gold.png" },
    ]
  },
  modern: {
    title: "Modern Minimalist",
    heroImage: "/modern_collection_earrings.png",
    description: "Clean lines and bold geometric patterns. Contemporary elegance that resonates with your personal narrative.",
    items: [
      { id: 301, name: "Emerald Square Pendant", price: "Rs 16,500", image: "/modern_emerald_pendant.png" },
      { id: 302, name: "Platinum Link Bracelet", price: "Rs 14,200", image: "/modern_platinum_bracelet_emerald.png" },
      { id: 303, name: "Gem Arch Cuff", price: "Rs 21,000", image: "/modern_collection_earrings.png" },
    ]
  }
};

const CollectionCategory = () => {
  const { id } = useParams();
  const category = collectionData[id] || collectionData.bridal;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div className="min-h-screen bg-[#fafafa] font-roboto animate-fade-in text-black">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0">
          <img 
            src={category.heroImage} 
            alt={category.title} 
            className="w-full h-full object-cover opacity-60 scale-105 transition-transform duration-[20s] ease-linear hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-8">
          <Link to="/collections" className="text-[#c5a35d] uppercase tracking-[0.4em] text-[10px] font-bold mb-8 inline-flex items-center group transition-colors hover:text-white">
            <span className="mr-4 group-hover:-translate-x-2 transition-transform duration-300">←</span> Back to Collections
          </Link>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic">{category.title}</h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg font-light leading-relaxed italic">"{category.description}"</p>
        </div>
      </section>

      {/* Filter/Count Bar*/}
      <div className="max-w-7xl mx-auto px-8 py-12 flex justify-between items-center border-b border-gray-100">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500">{category.items.length} Unique Pieces</span>
        {/* <div className="flex space-x-8 text-[10px] uppercase tracking-[0.2em] font-black pointer-events-none opacity-30">
          <span>Sort By</span>
          <span>Filter</span>
        </div> */}
      </div> 

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {category.items.map((item) => (
            <div key={item.id} className="group relative">
              {/* Image Container */}
              <div className="aspect-[4/5] bg-white overflow-hidden rounded-2xl shadow-sm group-hover:shadow-2xl transition-all duration-700 relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-x-0 bottom-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center">
                    <button className="bg-[#c5a35d] text-black px-10 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors duration-300 transform group-hover:scale-110">
                        Inquire Details
                    </button>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="mt-8 text-center px-4">
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-[#c5a35d] mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Masterwork {item.id}</h3>
                <h4 className="text-xl font-bold tracking-tight mb-2 uppercase">{item.name}</h4>
                <div className="w-8 h-[1px] bg-gray-200 mx-auto my-4 group-hover:w-16 transition-all duration-500 group-hover:bg-[#c5a35d]"></div>
                <p className="text-gray-400 text-sm font-semibold tracking-widest uppercase">{item.price}</p>
              </div>
              
              {/* Quick Link/Badge */}
              <div className="absolute top-6 left-6 pointer-events-none">
                 <div className="bg-black/80 backdrop-blur-md text-white px-4 py-1 text-[8px] uppercase tracking-widest font-black rounded-sm border border-white/10">Bespoke Artisan Item</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer / CTA Enhancement */}
      <section className="bg-white py-32 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-8 text-center flex flex-col items-center space-y-12">
            <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#c5a35d]"></div>
            <h2 className="text-3xl font-bold uppercase tracking-[0.2em] leading-tight italic">Every piece is customizable. <br/><span className="text-[#c5a35d]">Your Vision, Our Hand.</span></h2>
            <p className="text-gray-400 uppercase tracking-widest text-xs leading-loose">Interested in tailoring these pieces? Our master artisans are ready for Consultation.</p>
            <Link to="/atelier" className="group relative inline-flex items-center py-4 px-12 overflow-hidden border border-black hover:border-[#c5a35d] transition-colors rounded-sm">
                <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.3em] group-hover:text-[#c5a35d]">Consult the Atelier</span>
            </Link>
        </div>
      </section>

      <footer className="py-16 text-center border-t border-gray-100 opacity-50">
          <p className="text-[10px] uppercase tracking-[0.5em] font-medium text-gray-500">© 2026 Sellora Bespoke Artisan House</p>
      </footer>
    </div>
  );
};

export default CollectionCategory;
