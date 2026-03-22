import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-24 px-8 border-t border-white/5 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[50vh] h-[50vh] bg-[#c5a35d] rounded-full blur-[150px] opacity-[0.03] -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Brand Identity */}
                <div className="text-center mb-16">
                   <Link to="/" className="text-3xl font-black tracking-[0.4em] mb-4 block uppercase italic hover:text-[#c5a35d] transition-colors no-underline text-white">
                      SELLORA
                   </Link>
                   <p className="text-[#c5a35d] text-[10px] font-black uppercase tracking-[0.5em]">The Master House of Articulation</p>
                </div>

                {/* Main Navigation Links */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 w-full max-w-4xl border-y border-white/5 py-12 mb-16 text-center lg:text-left">
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">Gallery</h4>
                      <Link to="/collections" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Masterpieces</Link>
                      <Link to="/collections/bridal" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Bridal & Eternal</Link>
                      <Link to="/collections/heritage" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Heritage Selection</Link>
                   </div>
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">Process</h4>
                      <Link to="/custom-design" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">The Journey</Link>
                      <Link to="/atelier" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Private Atelier</Link>
                      <a href="#" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Master Artisans</a>
                   </div>
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">Studio</h4>
                      <Link to="/inquiry" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Concierge</Link>
                      <a href="#" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Bespoke Inquiry</a>
                      <a href="#" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Private Appointment</a>
                   </div>
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">Heritage</h4>
                      <a href="#" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Instagram</a>
                      <a href="#" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Digital Archive</a>
                      <a href="#" className="block text-sm font-light hover:text-[#c5a35d] transition-colors no-underline text-gray-400">Press</a>
                   </div>
                </div>

                {/* Final Legal & Social */}
                <div className="w-full flex flex-col md:flex-row justify-between items-center text-[8px] uppercase tracking-[0.4em] text-gray-500 space-y-8 md:space-y-0">
                   <div className="space-x-8">
                      <a href="#" className="hover:text-white">Privacy Policy</a>
                      <a href="#" className="hover:text-white">Safety Standard</a>
                   </div>
                   <span className="italic">Crafted in the eternal spirit of artisanal mastery &copy; 2026</span>
                   <div className="flex items-center space-x-2">
                       <div className="w-6 h-[1px] bg-white/10"></div>
                       <span>The House of Sellora</span>
                       <div className="w-6 h-[1px] bg-white/10"></div>
                   </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
