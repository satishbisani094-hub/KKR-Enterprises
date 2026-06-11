import React from 'react';
import { Train, Phone, MapPin, ArrowUp, Flame } from 'lucide-react';

export default function Footer() {
  const scrolltoTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Train Menu', href: '#menu' },
    { name: 'Catering Services', href: '#services' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer id="footer-root" className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-slate-900 pb-10">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="bg-orange-500 text-white p-2 rounded-xl">
                <Train className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                KKR ENTERPRISES
              </span>
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing fresh, hygienic, and highly affordable food catering services to train berths across Telangana. Trusted by tour groups, families, and solo commuters since years.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                <span className="text-slate-350">
                  6-5-67/68, Near Masjid E Quba, New Bhoiguda, Bhoiguda, Secunderabad, Telangana 500003, India
                </span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="tel:9603762339" className="text-slate-305 font-medium hover:text-orange-400 transition font-mono font-bold">
                  9603762339
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase text-white tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-orange-400 transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Menu Categories quick jumper */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase text-white tracking-widest">Our Top Boarding Menu</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
              <a href="#menu" className="hover:text-emerald-400 transition">🍛 Veg Thali Meal (₹70)</a>
              <a href="#menu" className="hover:text-emerald-400 transition">🍛 Chicken Meal (₹85)</a>
              <a href="#menu" className="hover:text-emerald-400 transition">🍚 Chicken Biryani (₹55)</a>
              <a href="#menu" className="hover:text-emerald-400 transition">🥟 Spiced Samosas (₹7)</a>
              <a href="#menu" className="hover:text-emerald-400 transition">🥟 Fresh Chapatis (₹5)</a>
              <a href="#menu" className="hover:text-emerald-400 transition">🥤 Pure Water Case (₹110)</a>
            </div>
            
            {/* Social media icons placeholders */}
            <div className="pt-2 flex items-center gap-3">
              <span className="text-[11px] uppercase font-bold tracking-widest text-slate-500">Official Channels:</span>
              <div className="flex gap-2 text-xs">
                <span className="bg-slate-900 border border-slate-800 text-slate-350 hover:text-white px-2.5 py-1 rounded-lg font-bold cursor-pointer">FB</span>
                <span className="bg-slate-900 border border-slate-800 text-slate-350 hover:text-white px-2.5 py-1 rounded-lg font-bold cursor-pointer">X</span>
                <span className="bg-slate-900 border border-slate-800 text-slate-350 hover:text-white px-2.5 py-1 rounded-lg font-bold cursor-pointer">IG</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom row: Rights and back to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500">
          <p>© 2026 KKR Enterprises Trains Catering & Services. All Rights Reserved.</p>
          
          <div className="flex items-center gap-4">
            <span className="text-orange-500/80 font-semibold uppercase tracking-[0.1em] text-[9px] flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-orange-500 animate-bounce" />
              <span>Telangana Railway Catering Pioneers</span>
            </span>
            <button
              onClick={scrolltoTop}
              className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white p-2 rounded-xl border border-slate-850 transition"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
