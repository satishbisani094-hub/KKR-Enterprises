import { Phone, ArrowRight, ShieldCheck, Clock, MapPin, Sparkles } from 'lucide-react';

interface HeroProps {
  heroImage: string;
}

export default function Hero({ heroImage }: HeroProps) {
  return (
    <section id="home" className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Absolute Decorative Blobs */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/80 rounded-full py-1.5 px-4 text-xs font-semibold text-orange-400 max-w-max mx-auto lg:mx-0 shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 animate-spin-slow" />
              <span>Telangana's Leading Train Catering Experts</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Fresh & Hygienic <br />
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                Food Delivered
              </span>{' '}
              <br className="hidden sm:inline" />
              for Train Passengers
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              KKR Enterprises Trains Catering & Services provides fresh, tasty, and affordable meals for railway travelers across Telangana. Quality food, timely delivery, and customer satisfaction guaranteed.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                id="hero-order-now-btn"
                href="#menu"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-450 text-white font-extrabold px-8 py-4 rounded-2xl shadow-lg shadow-orange-500/20 hover:shadow-orange-550/30 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 text-lg border-b-4 border-orange-700 hover:border-orange-600"
              >
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </a>

              <a
                id="hero-call-now-btn"
                href="tel:9603762339"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white font-bold px-8 py-4 rounded-2xl border-2 border-slate-700 transition duration-200 text-lg active:scale-95 hover:border-slate-600"
              >
                <Phone className="w-5 h-5 text-emerald-400" />
                <span>Call 9603762339</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800/80 max-w-xl mx-auto lg:mx-0 text-left font-sans">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-orange-400 font-mono">96037...</p>
                <p className="text-xs text-slate-400 mt-1">24/7 Hotline Service</p>
              </div>
              <div className="border-l border-slate-800 pl-6">
                <p className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">100%</p>
                <p className="text-xs text-slate-400 mt-1">Hygienic & Fresh</p>
              </div>
              <div className="border-l border-slate-800 pl-6">
                <p className="text-2xl sm:text-3xl font-black text-blue-400 font-mono">1-Click</p>
                <p className="text-xs text-slate-400 mt-1">WhatsApp Orders</p>
              </div>
            </div>
          </div>

          {/* Right Image/Promo Column */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none">
              {/* Image Frame with Double border glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-emerald-500 rounded-3xl blur-md opacity-25" />
              <div className="relative bg-slate-900 border-2 border-slate-700/80 p-3 rounded-3xl shadow-2xl">
                <img
                  id="hero-illustration-banner"
                  src={heroImage}
                  alt="KKR Enterprises Train Catering Thali Food"
                  className="w-full h-auto aspect-[16/9] lg:aspect-[4/3] object-cover rounded-2xl shadow-inner filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Passenger Card */}
                <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-xs animate-bounce">
                  <div className="bg-emerald-500/20 p-2 rounded-lg">
                    <ShieldCheck className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider">Hygienic standard</p>
                    <p className="text-[11px] text-slate-400">Packed in food-grade thermoboxes</p>
                  </div>
                </div>

                {/* Floating Delivery Card */}
                <div className="absolute -top-6 -right-6 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-xs">
                  <div className="bg-orange-500/20 p-2 rounded-lg">
                    <Clock className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider">On-Time Delivery</p>
                    <p className="text-[11px] text-slate-400">Right to your coach & seat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Row */}
        <div className="mt-20 border border-slate-800 bg-slate-900/60 rounded-3xl p-8 shadow-inner">
          <div className="text-center max-w-md mx-auto mb-8">
            <h2 className="text-2xl font-extrabold text-white">How To Order Train Meals</h2>
            <p className="text-xs text-slate-400 mt-1">Get hot meals delivered to your seat in 3 easy steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4 items-start">
              <div className="bg-orange-500 text-white font-mono font-black text-lg w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/15">
                01
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">Pick Your Favorite Dishes</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Browse our affordable menu of Veg/Non-Veg meals, spicy Biryanis, and warm snacks.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-emerald-500 text-white font-mono font-black text-lg w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/15">
                02
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">Add Passenger & Seat Info</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Fill in your Train Number, Coach, Seat/Berth No, and Junction Station in Secunderabad/Telangana.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-blue-500 text-white font-mono font-black text-lg w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/15">
                03
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">Hassle-Free Direct Delivery</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our delivery representative boards the train at the selected station and hands your hot box to you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
