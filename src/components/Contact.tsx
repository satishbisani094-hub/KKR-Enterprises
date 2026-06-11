import React, { useState } from 'react';
import { Phone, MapPin, MessageSquare, Send, Mail, BookmarkCheck, Check } from 'lucide-react';

interface ContactProps {
  onAddGeneralEnquiry: (name: string, phone: string, msg: string) => void;
}

export default function Contact({ onAddGeneralEnquiry }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please enter your name';
    if (!phone.trim()) {
      errs.phone = 'Please enter your contact phone';
    } else if (!/^[0-9]{10}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!message.trim()) errs.message = 'Please enter your message or question';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onAddGeneralEnquiry(name, phone, message);
    setSuccess(true);
    
    // Construct WhatsApp message containing customer details and the menu
    const menuMsg = `*New Catering Enquiry from Website* 🍛🚂\n\n` +
      `• *Name:* ${name}\n` +
      `• *Phone:* ${phone}\n` +
      `• *Message:* ${message}\n\n` +
      `*Our Menu & Prices:*\n` +
      `• Veg Meals - ₹70\n` +
      `• Egg Meals - ₹80\n` +
      `• Chicken Meals - ₹85\n` +
      `• Fish Meals - ₹85\n` +
      `• Veg Biryani - ₹35\n` +
      `• Egg Biryani - ₹45\n` +
      `• Chicken Biryani - ₹55\n` +
      `• Chapati (1 Piece) - ₹5\n` +
      `• Water Case - ₹110\n` +
      `• Samosa (1 Piece) - ₹7`;

    const waUrl = `https://wa.me/919603762339?text=${encodeURIComponent(menuMsg)}`;
    window.open(waUrl, '_blank');

    // reset form
    setName('');
    setPhone('');
    setMessage('');

    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  // Google Maps address link:
  // 6-5-67/68, Near Masjid E Quba, New Bhoiguda, Bhoiguda, Secunderabad, Telangana 500003, India
  const embedMapUrl = "https://maps.google.com/maps?q=6-5-67/68,%20Near%20Masjid%20E%2520Quba,%20New%20Bhoiguda,%20Bhoiguda,%20Secunderabad,%20Telangana%2520500003&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Visual Decorators */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-1/4 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-orange-400 bg-slate-800 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3">
            Contact Catering Hub
          </h2>
          <p className="text-xs text-slate-400 mt-2">
            Have questions about group sizes, platform delivery schedules, or special food specifications? Leave us a line or call instantly.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LHS: Info Cards & Maps */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Quick Connect details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone Card */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex gap-4">
                <div className="bg-orange-500/10 p-3 rounded-xl text-orange-400 h-max shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Call 24/7 Hotline</p>
                  <a href="tel:9603762339" className="block text-lg font-mono font-black text-white hover:text-orange-400 transition">
                    9603762339
                  </a>
                  <p className="text-[11px] text-slate-400 leading-none mt-1">Instant delivery coordination</p>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex gap-4">
                <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-400 h-max shrink-0">
                  <MessageSquare className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">WhatsApp Support</p>
                  <a
                    href="https://wa.me/919603762339?text=Hello%20KKR%20Enterprises%20Catering%20Services%2C%20I%20have%20an%20enquiry!"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 rounded-xl transition mt-1 text-center border-b-2 border-emerald-700 hover:border-emerald-600"
                  >
                    Quick Chat
                  </a>
                </div>
              </div>

            </div>

            {/* Address Card */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex gap-4">
              <div className="bg-blue-500/10 p-3 rounded-xl text-blue-400 h-max shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Secunderabad Base Kitchen Address</p>
                <p className="text-sm font-bold text-slate-205 leading-relaxed">
                  6-5-67/68, Near Masjid E Quba, New Bhoiguda, Bhoiguda, Secunderabad, Telangana 500003, India
                </p>
                <p className="text-[11px] text-slate-400">Located conveniently near major Secunderabad rail platforms for lightning-fast delivery.</p>
              </div>
            </div>

            {/* Google Map Embed Frame */}
            <div className="bg-slate-950 p-3.5 rounded-3xl border border-slate-800 shadow-xl overflow-hidden relative group">
              <div className="absolute top-5 left-5 z-10 bg-slate-900/90 backdrop-blur border border-slate-750 py-1.5 px-3 rounded-full text-[11px] font-bold text-white flex items-center gap-1.5 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                <span>KKR Base Kitchen Location</span>
              </div>
              <iframe
                title="KKR Enterprises Base Location Map Map"
                src={embedMapUrl}
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 border border-slate-800"
              />
            </div>

          </div>

          {/* RHS: Contact Form */}
          <div className="lg:col-span-6 bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-2xl relative">
            
            <div className="space-y-2 mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-orange-500" />
                <span>Online Order & Catering Enquiry Form</span>
              </h3>
              <p className="text-xs text-slate-400">
                Want customized bulk options, specialized train stop scheduling, or private party requests? Submit the form, and we'll call you back.
              </p>
            </div>

            {success ? (
              <div className="h-80 flex flex-col items-center justify-center text-center space-y-4 bg-slate-900/40 p-6 rounded-2xl border border-emerald-500/20 animate-fadeIn">
                <div className="bg-emerald-500/20 text-emerald-400 p-4 rounded-full">
                  <Check className="w-8 h-8 font-black" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-white text-lg">Enquiry Logged Successfully!</h4>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Thank you. We have saved your enquiry details. Our Secunderabad catering officer will contact you on your registered mobile number shortly.
                  </p>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-slate-800 text-xs px-4 py-2 rounded-xl text-slate-350 hover:text-white"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Your Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra"
                    className={`w-full bg-slate-900 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition ${
                      errors.name ? 'border-rose-500' : 'border-slate-800'
                    }`}
                  />
                  {errors.name && <p className="text-[10px] text-rose-550 font-bold">{errors.name}</p>}
                </div>

                {/* Mobile */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Your Contact Phone *</label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9603762339"
                    className={`w-full bg-slate-900 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono ${
                      errors.phone ? 'border-rose-500' : 'border-slate-800'
                    }`}
                  />
                  {errors.phone && <p className="text-[10px] text-rose-550 font-bold">{errors.phone}</p>}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">What are you looking to order? (Specials, Dates, Passengers) *</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. We need chicken meals and water cases for 24 people on Konark Express next Monday..."
                    rows={4}
                    className={`w-full bg-slate-900 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition resize-none ${
                      errors.message ? 'border-rose-500' : 'border-slate-800'
                    }`}
                  />
                  {errors.message && <p className="text-[10px] text-rose-550 font-bold">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-450 text-white font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-orange-500/15 text-sm transition-all duration-200 active:scale-95 border-b-4 border-orange-700 hover:border-orange-600 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Order Enquiry</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
