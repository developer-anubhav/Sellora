import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    // Enable scroll when menu closes
    document.body.style.overflow = 'auto';
  }, [location]);

  const toggleMenu = () => {
    const nextState = !isMobileMenuOpen;
    setIsMobileMenuOpen(nextState);
    document.body.style.overflow = nextState ? 'hidden' : 'auto';
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-8 py-6 ${isScrolled || isMobileMenuOpen ? 'bg-black/95 backdrop-blur-md py-4' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group no-underline">
            <div className="w-8 h-8 rounded-full border-2 border-[#c5a35d] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
               <span className="text-[#c5a35d] text-xs font-black uppercase">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black tracking-[0.3em] text-lg leading-none uppercase italic group-hover:text-[#c5a35d] transition-colors">SELLORA</span>
              <span className="text-[7px] text-gray-500 uppercase tracking-[0.4em] font-bold">Bespoke Artisan details</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex space-x-12 text-[10px] font-black uppercase tracking-[0.2em] list-none">
            <li>
              <Link to="/atelier" className="relative py-2 group overflow-hidden transition-all duration-300 hover:text-[#c5a35d] no-underline text-white">
                The Atelier
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#c5a35d] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
              </Link>
            </li>
            <li>
              <Link to="/collections" className="relative py-2 group overflow-hidden transition-all duration-300 hover:text-[#c5a35d] no-underline text-white">
                Collections
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#c5a35d] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
              </Link>
            </li>
            <li>
              <Link to="/custom-design" className="relative py-2 group overflow-hidden transition-all duration-300 hover:text-[#c5a35d] no-underline text-white">
                Bespoke Journey
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#c5a35d] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
              </Link>
            </li>
          </ul>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
             <Link to="/inquiry" className="text-[10px] px-8 py-3 border border-[#c5a35d]/30 hover:border-[#c5a35d] text-[#c5a35d] hover:bg-[#c5a35d] hover:text-black transition-all duration-500 font-black uppercase tracking-[0.2em] rounded-sm bg-transparent no-underline">
               Book Consultation
             </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center">
             <button 
               onClick={toggleMenu}
               className="text-white p-2 hover:text-[#c5a35d] transition-colors focus:outline-none"
             >
               <div className="w-6 h-5 relative flex flex-col justify-between">
                  <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
               </div>
             </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[90] bg-black transition-all duration-700 lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col items-center justify-center h-full space-y-12 text-center p-8 bg-black">
              <Link to="/atelier" className="text-4xl font-black uppercase italic tracking-tighter text-white hover:text-[#c5a35d] transition-colors no-underline">The Atelier</Link>
              <Link to="/collections" className="text-4xl font-black uppercase italic tracking-tighter text-white hover:text-[#c5a35d] transition-colors no-underline">Collections</Link>
              <Link to="/custom-design" className="text-4xl font-black uppercase italic tracking-tighter text-white hover:text-[#c5a35d] transition-colors no-underline">Bespoke Journey</Link>
              <div className="w-12 h-[1px] bg-white/10 my-8"></div>
              <Link to="/inquiry" className="text-xs font-black uppercase tracking-[0.3em] text-[#c5a35d] border border-[#c5a35d] px-12 py-5 rounded-sm hover:bg-[#c5a35d] hover:text-black transition-all no-underline">Book Consultation</Link>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] bg-[#c5a35d] rounded-full blur-[150px] opacity-[0.05] pointer-events-none"></div>
      </div>
    </>
  );
};

export default Navbar;
