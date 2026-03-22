import React, { useEffect, useState } from 'react';

const Inquiry = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    interest: 'Bespoke Design',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your interest. A Sellora representative will contact you shortly.');
  };

  return (
    <div className="min-h-screen bg-white font-roboto animate-fade-in text-black">
      <div className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row items-stretch gap-24">
        
        {/* Left Side - Info & Branding */}
        <div className="lg:w-1/3 flex flex-col justify-between">
          <div>
            <span className="text-[#c5a35d] uppercase tracking-[0.5em] text-[10px] font-black mb-8 block">
              Direct Consultation
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase italic leading-none">
              PRIVATE <br/><span className="text-[#c5a35d]">INQUIRY</span>
            </h1>
            <p className="text-gray-400 text-lg font-light leading-relaxed mb-12">
              Our bespoke service is a collaborative journey of artistry. Whether you have a clear vision or need 
              guidance, we invite you to begin the conversation.
            </p>
          </div>
          
          <div className="space-y-8 border-t border-gray-100 pt-12">
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-2">Our Studio</h4>
               <p className="text-gray-500 font-light italic">Artisans' District, <br/>Level 12, Bespoke Plaza <br/>Mumbai, India</p>
            </div>
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-2">Direct lines</h4>
               <p className="text-gray-500 font-light italic">Concierge: +91 900 123 4567 <br/>Atelier: inquiry@sellora.com</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="lg:w-2/3 bg-black rounded-[3rem] p-12 md:p-20 text-white relative shadow-2xl overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#c5a35d]/10 rounded-full blur-[100px]"></div>
            
            <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-2 group">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-focus-within:text-[#c5a35d] transition-colors">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter Your Full Name" 
                        className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#c5a35d] outline-none transition-all placeholder:text-white/60 uppercase font-bold tracking-widest text-sm" 
                      />
                    </div>
                    <div className="space-y-2 group">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-focus-within:text-[#c5a35d] transition-colors">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter Your Email Address" 
                        className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#c5a35d] outline-none transition-all placeholder:text-white/60 italic font-medium tracking-widest text-sm" 
                      />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-2 group">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-focus-within:text-[#c5a35d] transition-colors">Primary Interest</label>
                      <select 
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#c5a35d] outline-none transition-all uppercase font-bold tracking-widest text-sm appearance-none cursor-pointer"
                      >
                        <option value="Bespoke Design" className="bg-black">Bespoke Diamond Design</option>
                        <option value="Collection Inquiry" className="bg-black">Collection Item Inquiry</option>
                        <option value="Workshop Visit" className="bg-black">Atelier Visit Request</option>
                        <option value="Restoration" className="bg-black">Heritage Restoration</option>
                      </select>
                    </div>
                    <div className="space-y-2 group">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-focus-within:text-[#c5a35d] transition-colors">Estimated Budget Range</label>
                      <input 
                        type="text" 
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="Rs 50,000+" 
                        className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#c5a35d] outline-none transition-all placeholder:text-white/60 font-bold tracking-widest text-sm" 
                      />
                    </div>
                </div>

                <div className="space-y-2 group">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-focus-within:text-[#c5a35d] transition-colors">Your Vision & Message</label>
                    <textarea 
                        rows="4" 
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="DESCRIBE THE PIECE YOU IMAGINE..." 
                        className="w-full bg-transparent border-b border-white/20 py-4 focus:border-[#c5a35d] outline-none transition-all placeholder:text-white/60 uppercase font-light tracking-widest text-sm resize-none"
                    ></textarea>
                </div>

                <div className="pt-8">
                    <button type="submit" className="group relative w-full border border-[#c5a35d] text-[#c5a35d] font-black py-6 uppercase tracking-[0.4em] transition-all hover:bg-[#c5a35d] hover:text-black rounded-sm group overflow-hidden">
                        <span className="relative z-10 transition-transform group-hover:scale-110 block">Send Inquiry</span>
                    </button>
                    <p className="mt-6 text-[8px] text-gray-500 uppercase tracking-widest text-center">Your privacy is absolute. We do not share data with any third party.</p>
                </div>
            </form>
        </div>
      </div>

    </div>
  );
};

export default Inquiry;
