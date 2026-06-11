import React, { useState } from 'react';
import { CartItem, TrainDetails, MenuItem } from '../types';
import { X, Trash2, ArrowRight, Train, User, Phone, MapPin, Calendar, Clock, ClipboardList, Info, MessageSquareCode } from 'lucide-react';
import { DELIVERY_STATIONS } from '../data';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  onClearCart: () => void;
  onSubmitEnquiry: (details: {
    customerName: string;
    phone: string;
    trainDetails: TrainDetails;
    message: string;
  }) => void;
}

export default function Cart({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onSubmitEnquiry,
}: CartProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [trainNumber, setTrainNumber] = useState('');
  const [trainName, setTrainName] = useState('');
  const [coachNumber, setCoachNumber] = useState('');
  const [berthNumber, setBerthNumber] = useState('');
  const [pnrNumber, setPnrNumber] = useState('');
  const [junctionStation, setJunctionStation] = useState(DELIVERY_STATIONS[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!customerName.trim()) errors.customerName = 'Name is required';
    if (!phone.trim()) {
      errors.phone = 'Phone is required';
    } else if (!/^[0-9]{10}$/.test(phone.trim())) {
      errors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!trainNumber.trim()) errors.trainNumber = 'Train No. is required';
    if (!coachNumber.trim()) errors.coachNumber = 'Coach No. is required';
    if (!berthNumber.trim()) errors.berthNumber = 'Berth No. is required';
    if (!pnrNumber.trim()) {
      errors.pnrNumber = 'PNR number is required';
    } else if (pnrNumber.trim().length !== 10) {
      errors.pnrNumber = 'Indian Railways PNR must be 10 digits';
    }
    if (!date) errors.date = 'Delivery date is required';
    if (!time) errors.time = 'Delivery time is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const getWhatsAppMessageText = () => {
    const itemLines = cart.map(
      (item) => `• ${item.menuItem.name} (x${item.quantity}) - ₹${item.menuItem.price * item.quantity}`
    ).join('\n');

    const text = `*New Train Catering Order Enquiry* 🍱🚂\n\n` +
      `*CUSTOMER DETAILS:*\n` +
      `• Name: ${customerName}\n` +
      `• Mobile: ${phone}\n\n` +
      `*TRAIN DETAILS:*\n` +
      `• Train: ${trainName ? `${trainName} (#${trainNumber})` : `#${trainNumber}`}\n` +
      `• Junction: ${junctionStation}\n` +
      `• Coach/Berth: ${coachNumber} / Berth: ${berthNumber}\n` +
      `• PNR No: ${pnrNumber}\n` +
      `• Date/Time: ${date} at ${time}\n\n` +
      `*ORDERED ITEMS:*\n` +
      `${itemLines}\n\n` +
      `*Total Amount: ₹${totalAmount}*\n` +
      `_Message/Instructions: ${notes || 'None'}_\n\n` +
      `Please confirm availability and boarding coordination. Thank you!`;

    return encodeURIComponent(text);
  };

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      const firstError = Object.keys(formErrors)[0];
      const errEl = document.getElementById(`checkout-${firstError}`);
      errEl?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const encodedText = getWhatsAppMessageText();
    // Primary phone: 9603762339
    const waUrl = `https://wa.me/919603762339?text=${encodedText}`;
    
    // Log the enquiry locally for persistence as well so they don't lose it
    onSubmitEnquiry({
      customerName,
      phone,
      trainDetails: {
        trainNumber,
        trainName,
        coachNumber,
        berthNumber,
        pnrNumber,
        junctionStation,
        date,
        time,
      },
      message: notes,
    });

    onClose();
    // Open WhatsApp
    window.open(waUrl, '_blank');
  };

  const handleLocalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSubmitEnquiry({
      customerName,
      phone,
      trainDetails: {
        trainNumber,
        trainName,
        coachNumber,
        berthNumber,
        pnrNumber,
        junctionStation,
        date,
        time,
      },
      message: notes,
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog">
      {/* Dark overlay backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Slide-over panel */}
        <div className="w-screen max-w-lg bg-slate-900 border-l border-slate-800 flex flex-col shadow-2xl relative">
          
          {/* Header */}
          <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500/20 p-2 rounded-xl text-orange-400">
                <Train className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-white">Your Food Train Boarding</h2>
                <p className="text-xs text-slate-400 font-medium">KKR Enterprises Catering</p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 p-2 rounded-xl transition"
              title="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {cart.length === 0 ? (
              <div className="h-96 flex flex-col items-center justify-center text-center space-y-4">
                <div className="bg-slate-800 p-6 rounded-full text-slate-500 animate-pulse">
                  <ClipboardList className="w-12 h-12" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-white text-lg">Your Order Bin is Empty</h3>
                  <p className="text-xs text-slate-400 max-w-xs">
                    Browse our hygienic railway meals and snacks list, then click "Add to Order" to begin!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-orange-500 hover:bg-orange-400 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition duration-200"
                >
                  Browse Menu Candidates
                </button>
              </div>
            ) : (
              <>
                {/* 1. Items List */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Selected Items</h3>
                    <button
                      onClick={onClearCart}
                      className="text-xs text-rose-450 hover:text-rose-400 flex items-center gap-1 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Empty Bin</span>
                    </button>
                  </div>

                  <div className="divide-y divide-slate-800/80 bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden p-2">
                    {cart.map((item) => (
                      <div key={item.menuItem.id} className="p-3.5 flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full inline-block ${item.menuItem.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                            {item.menuItem.name}
                          </h4>
                          <p className="text-xs font-mono text-slate-400">
                            ₹{item.menuItem.price} each
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          {/* Small Quantity selector */}
                          <div className="flex items-center border border-slate-750 bg-slate-900 rounded-lg overflow-hidden">
                            <button
                              onClick={() => onRemoveFromCart(item.menuItem)}
                              className="px-2 py-1 hover:bg-slate-800 text-slate-400 hover:text-white transition"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-bold text-white font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onAddToCart(item.menuItem)}
                              className="px-2 py-1 hover:bg-slate-800 text-slate-400 hover:text-white transition"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-right min-w-[60px]">
                            <p className="text-sm font-mono font-bold text-slate-100">
                              ₹{item.menuItem.price * item.quantity}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Subtotal Row */}
                    <div className="p-4 bg-slate-900/60 flex items-center justify-between border-t border-slate-800">
                      <span className="text-xs font-bold text-slate-400">Subtotal amount</span>
                      <span className="text-lg font-mono font-black text-orange-400">
                        ₹{totalAmount}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. Passenger & Train details Form */}
                <form className="space-y-5 border-t border-slate-800 pt-6">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Passenger & Train Details</h3>
                    <p className="text-[11px] text-slate-500">All fields are required to secure timely delivery to your berth.</p>
                  </div>

                  {/* Customer Contact Name */}
                  <div className="space-y-1.5" id="checkout-customerName">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-orange-400" />
                      <span>Contact Passenger Name *</span>
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Satish Prasad"
                      className={`w-full bg-slate-950 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition ${
                        formErrors.customerName ? 'border-rose-500' : 'border-slate-800'
                      }`}
                    />
                    {formErrors.customerName && <p className="text-[10px] text-rose-550 font-bold">{formErrors.customerName}</p>}
                  </div>

                  {/* Customer Phone Contact */}
                  <div className="space-y-1.5" id="checkout-phone">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-orange-400" />
                      <span>Delivery Contact Mobile *</span>
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9603762339"
                      className={`w-full bg-slate-950 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono ${
                        formErrors.phone ? 'border-rose-500' : 'border-slate-800'
                      }`}
                    />
                    {formErrors.phone && <p className="text-[10px] text-rose-550 font-bold">{formErrors.phone}</p>}
                  </div>

                  {/* Train details (Numbered & Named) */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5" id="checkout-trainNumber">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <Train className="w-3.5 h-3.5 text-orange-400" />
                        <span>Train No. *</span>
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={trainNumber}
                        onChange={(e) => setTrainNumber(e.target.value)}
                        placeholder="e.g. 12702"
                        className={`w-full bg-slate-950 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono ${
                          formErrors.trainNumber ? 'border-rose-500' : 'border-slate-800'
                        }`}
                      />
                      {formErrors.trainNumber && <p className="text-[10px] text-rose-550 font-bold">{formErrors.trainNumber}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <Train className="w-3.5 h-3.5 text-orange-400" />
                        <span>Train Name (Opt.)</span>
                      </label>
                      <input
                        type="text"
                        value={trainName}
                        onChange={(e) => setTrainName(e.target.value)}
                        placeholder="e.g. Hussain Sagar Exp"
                        className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition"
                      />
                    </div>
                  </div>

                  {/* Coach & Berth Numbers */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5" id="checkout-coachNumber">
                      <label className="text-xs font-bold text-slate-300">Coach Number *</label>
                      <input
                        type="text"
                        value={coachNumber}
                        onChange={(e) => setCoachNumber(e.target.value)}
                        placeholder="e.g. S3 or B1"
                        className={`w-full bg-slate-950 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono uppercase ${
                          formErrors.coachNumber ? 'border-rose-500' : 'border-slate-800'
                        }`}
                      />
                      {formErrors.coachNumber && <p className="text-[10px] text-rose-550 font-bold">{formErrors.coachNumber}</p>}
                    </div>

                    <div className="space-y-1.5" id="checkout-berthNumber">
                      <label className="text-xs font-bold text-slate-300">Seat/Berth No. *</label>
                      <input
                        type="text"
                        value={berthNumber}
                        onChange={(e) => setBerthNumber(e.target.value)}
                        placeholder="e.g. 23"
                        className={`w-full bg-slate-950 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono ${
                          formErrors.berthNumber ? 'border-rose-500' : 'border-slate-800'
                        }`}
                      />
                      {formErrors.berthNumber && <p className="text-[10px] text-rose-550 font-bold">{formErrors.berthNumber}</p>}
                    </div>
                  </div>

                  {/* PNR Number */}
                  <div className="space-y-1.5" id="checkout-pnrNumber">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <ClipboardList className="w-3.5 h-3.5 text-orange-400" />
                      <span>Indian Railways PNR Number *</span>
                    </label>
                    <input
                      type="text"
                      maxLength={10}
                      value={pnrNumber}
                      onChange={(e) => setPnrNumber(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 4305829104"
                      className={`w-full bg-slate-950 border text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono tracking-wider ${
                        formErrors.pnrNumber ? 'border-rose-500' : 'border-slate-800'
                      }`}
                    />
                    {formErrors.pnrNumber && <p className="text-[10px] text-rose-550 font-bold">{formErrors.pnrNumber}</p>}
                  </div>

                  {/* Delivery Junction Station */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-400" />
                      <span>Boarding Station Delivery Hub *</span>
                    </label>
                    <select
                      value={junctionStation}
                      onChange={(e) => setJunctionStation(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition"
                    >
                      {DELIVERY_STATIONS.map((station) => (
                        <option key={station} value={station} className="bg-slate-950">
                          {station}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Delivery Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5" id="checkout-date">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-orange-400" />
                        <span>Date *</span>
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={new Date().toISOString().split('T')[0]} // restrict past dates
                        onChange={(e) => setDate(e.target.value)}
                        className={`w-full bg-slate-950 border text-slate-250 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono ${
                          formErrors.date ? 'border-rose-500' : 'border-slate-800'
                        }`}
                      />
                      {formErrors.date && <p className="text-[10px] text-rose-550 font-bold">{formErrors.date}</p>}
                    </div>

                    <div className="space-y-1.5" id="checkout-time">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-orange-400" />
                        <span>Est. Train Time *</span>
                      </label>
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className={`w-full bg-slate-950 border text-slate-250 text-sm rounded-xl p-3 focus:outline-none focus:border-orange-500 transition font-mono ${
                          formErrors.time ? 'border-rose-500' : 'border-slate-800'
                        }`}
                      />
                      {formErrors.time && <p className="text-[10px] text-rose-550 font-bold">{formErrors.time}</p>}
                    </div>
                  </div>

                  {/* Special Custom Notes */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Special Instructions / Cooking Notes (Opt.)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Make chicken meal spicy, separate sambhar, deliver on platform side"
                      rows={2}
                      className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 focus:outline-none focus:border-orange-500 transition resize-none"
                    />
                  </div>

                  {/* Guidelines Indicator */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 flex gap-2.5 items-start">
                    <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Your order inquiry is entirely non-binding. Clicking submit redirects you to WhatsApp to coordinate the direct hot-pot delivery timing. You can also pay on boarding.
                    </p>
                  </div>

                  {/* Submission Action Grid */}
                  <div className="grid grid-cols-1 gap-3 pt-2">
                    <button
                      type="submit"
                      onClick={handleWhatsAppRedirect}
                      className="w-full bg-emerald-650 hover:bg-emerald-600 text-white font-extrabold py-4 px-6 rounded-2xl flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/15 text-sm transition-all duration-300 active:scale-95 border-b-4 border-emerald-800 hover:border-emerald-700 cursor-pointer"
                    >
                      <span className="text-lg">💬</span>
                      <span>Send Order on WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleLocalSubmit}
                      className="w-full bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition duration-200 text-xs active:scale-95 hover:border-slate-600 border border-slate-700"
                    >
                      <span>Submit Website Booking Only</span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
