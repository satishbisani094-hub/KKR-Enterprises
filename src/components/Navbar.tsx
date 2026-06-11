import { useState, useEffect } from 'react';
import { Phone, ShoppingCart, Menu as MenuIcon, X, Train, Clock } from 'lucide-react';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartItemCount, onOpenCart }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Menu', href: '#menu' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="navbar-root"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 text-white backdrop-blur-md shadow-lg py-3'
          : 'bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <a id="nav-brand-logo" href="#home" className="flex items-center gap-3 group">
            <div className="bg-orange-500 text-white p-2 rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
              <Train className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-transparent">
                  KKR ENTERPRISES
                </span>
                <span className="bg-emerald-500 text-[10px] text-white font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Live Thali
                </span>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold group-hover:text-orange-400 transition-colors">
                Trains Catering & Services
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  id={`nav-link-desktop-${link.name.toLowerCase().replace(' ', '-')}`}
                  key={link.name}
                  href={link.href}
                  className="font-medium text-sm text-slate-300 hover:text-orange-400 transition-all duration-200 relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-4">
              {/* Call Now */}
              <a
                id="call-now-nav-desktop"
                href="tel:9603762339"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 shadow-md shadow-emerald-600/10 active:scale-95 border-b-2 border-emerald-700 hover:border-emerald-600"
              >
                <Phone className="w-4 h-4" />
                <span>Call 9603762339</span>
              </a>

              {/* Shopping Cart Button */}
              <button
                id="cart-btn-nav-desktop"
                onClick={onOpenCart}
                className="relative bg-orange-500 hover:bg-orange-400 text-white p-2.5 rounded-xl transition-all duration-300 shadow-md shadow-orange-500/10 active:scale-95 group flex items-center justify-center border-b-2 border-orange-600 hover:border-orange-500"
                aria-label="Open catering order bin"
              >
                <ShoppingCart className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-slate-900 text-xs font-black min-w-[20px] h-5 rounded-full flex items-center justify-center px-1 animate-bounce border-2 border-slate-950 font-mono">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Right Icons (Cart + Burger) */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Shopping Cart (Mobile) */}
            <button
              id="cart-btn-nav-mobile"
              onClick={onOpenCart}
              className="relative bg-orange-500 hover:bg-orange-400 text-white p-2.5 rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-slate-900 text-xs font-black min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 font-mono border border-slate-950">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Hamburger Button */}
            <button
              id="hamburger-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="bg-slate-800 text-slate-200 p-2.5 rounded-xl hover:bg-slate-700 transition"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden bg-slate-950 border-t border-slate-800 animate-fadeIn shadow-2xl">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navLinks.map((link) => (
              <a
                id={`nav-link-mobile-${link.name.toLowerCase().replace(' ', '-')}`}
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block font-medium text-slate-200 hover:text-orange-400 tracking-wide text-base px-3 py-2 rounded-lg hover:bg-slate-900/60 transition"
              >
                {link.name}
              </a>
            ))}

            {/* Mobile Call Details */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-3 px-3">
              <a
                id="call-now-nav-mobile"
                href="tel:9603762339"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-extrabold text-base transition duration-200 border-b-2 border-emerald-700 font-mono"
              >
                <Phone className="w-5 h-5 animate-bounce" />
                <span>Call 9603762339</span>
              </a>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-mono">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>Instant Railway Food Delivery Telangana</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
