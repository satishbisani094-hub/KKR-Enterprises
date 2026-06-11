import React, { useState } from 'react';
import { MessageSquare, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export default function MenuDispatcher() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSendMenu = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const cleanPhone = phoneNumber.trim().replace(/\D/g, '');
    if (!cleanPhone) {
      setError('Please enter a mobile number');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    const menuMsg = `*KKR Enterprises - Trains Catering & Services* 🍛🚂\n\n` +
      `Hello! Here is our official menu and price list:\n\n` +
      `• Veg Meals - ₹70\n` +
      `• Egg Meals - ₹80\n` +
      `• Chicken Meals - ₹85\n` +
      `• Fish Meals - ₹85\n` +
      `• Veg Biryani - ₹35\n` +
      `• Egg Biryani - ₹45\n` +
      `• Chicken Biryani - ₹55\n` +
      `• Chapati (1 Piece) - ₹5\n` +
      `• Water Case - ₹110\n` +
      `• Samosa (1 Piece) - ₹7\n\n` +
      `We deliver hot, fresh, and hygienic food directly to your train berth. Call us at 9603762339 to book!`;

    const targetPhone = `91${cleanPhone}`;
    const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(menuMsg)}`;
    
    // Open WhatsApp
    window.open(waUrl, '_blank');
    setSuccess(true);
    setPhoneNumber('');

    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  return (
    <section id="menu-dispatcher" className="py-12 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-t border-slate-800 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-3 max-w-lg text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-1 px-3 rounded-full text-xs font-bold uppercase tracking-wider mx-auto md:mx-0">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Menu Share</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              WhatsApp Menu Dispatcher
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              If a customer sends a message or calls, use this tool to quickly send the menu card (items & prices) to their WhatsApp number. Or, customers can enter their own number to get the menu instantly!
            </p>
          </div>

          <form onSubmit={handleSendMenu} className="w-full max-w-sm space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Recipient Mobile Number *</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-bold font-mono">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 9603762339"
                  className={`w-full bg-slate-950/80 border text-white text-sm rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-emerald-500 transition font-mono tracking-wider ${
                    error ? 'border-rose-500/50' : 'border-slate-800'
                  }`}
                />
              </div>
              
              {error && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-semibold pt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 animate-bounce" />
                  <span>Redirecting to WhatsApp to send menu...</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/15 text-sm transition-all duration-200 active:scale-95 border-b-4 border-emerald-800 hover:border-emerald-700 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Menu on WhatsApp</span>
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
