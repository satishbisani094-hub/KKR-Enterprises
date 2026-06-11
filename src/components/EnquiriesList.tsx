import { Enquiry } from '../types';
import { Clock, ClipboardList, CheckCircle2, ChevronDown, ChevronUp, Copy, ExternalLink, XCircle, Trash2, Calendar, MapPin, Train } from 'lucide-react';
import { useState } from 'react';

interface EnquiriesListProps {
  enquiries: Enquiry[];
  onCancelEnquiry: (id: string) => void;
  onClearAll: () => void;
}

export default function EnquiriesList({ enquiries, onCancelEnquiry, onClearAll }: EnquiriesListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (enquiries.length === 0) return null;

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleCopyDetails = (enquiry: Enquiry) => {
    const itemsText = enquiry.items
      .map((it) => `${it.menuItem.name} x${it.quantity}`)
      .join(', ');

    const textPayload = `KKR Enterprises Train Order Booking ID: ${enquiry.id}\n` +
      `Passenger: ${enquiry.customerName}\n` +
      `Train: ${enquiry.trainDetails?.trainNumber || ''} / Coach: ${enquiry.trainDetails?.coachNumber || ''} / Berth: ${enquiry.trainDetails?.berthNumber || ''}\n` +
      `Station Hub: ${enquiry.trainDetails?.junctionStation || ''}\n` +
      `Date/Time: ${enquiry.trainDetails?.date || ''} at ${enquiry.trainDetails?.time || ''}\n` +
      `Items: ${itemsText}\n` +
      `Total: ₹${enquiry.totalAmount}\n` +
      `Status: ${enquiry.status}`;

    navigator.clipboard.writeText(textPayload);
    setCopiedId(enquiry.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getStatusColor = (status: Enquiry['status']) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-250';
      case 'Contacted': return 'bg-blue-100 text-blue-800 border-blue-250';
      case 'Delivered': return 'bg-emerald-100 text-emerald-800 border-emerald-250';
      case 'Cancelled': return 'bg-slate-100 text-slate-800 border-slate-205';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <section id="tracker" className="py-16 bg-slate-100 border-y border-slate-200/60 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 flex items-center gap-2">
              <ClipboardList className="w-7 h-7 text-orange-500" />
              <span>Your App Order Enquiries</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Track submission status, cancel pending requests, or copy booking sheets to WhatsApp.
            </p>
          </div>

          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-rose-600 hover:text-rose-500 flex items-center gap-1 self-start sm:self-center border border-rose-200 hover:border-rose-300 bg-white px-3 py-1.5 rounded-xl transition shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        </div>

        {/* List Grid */}
        <div className="space-y-4">
          {enquiries.map((enquiry) => {
            const isExpanded = expandedId === enquiry.id;
            const train = enquiry.trainDetails;

            return (
              <div
                id={`enquiry-card-${enquiry.id}`}
                key={enquiry.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                {/* Summary Row */}
                <div
                  onClick={() => toggleExpand(enquiry.id)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition select-none"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-black text-slate-700 bg-slate-100 py-0.5 px-2.5 rounded-lg border border-slate-200">
                        {enquiry.id}
                      </span>
                      <span className="text-xs text-slate-400 font-bold font-mono">
                        {enquiry.timestamp}
                      </span>
                      <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded border ${getStatusColor(enquiry.status)}`}>
                        {enquiry.status}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2 mt-1">
                      <span>{enquiry.customerName}</span>
                      <span className="font-mono text-xs font-normal text-slate-400">({enquiry.phone})</span>
                    </h3>

                    {train && (
                      <p className="text-xs text-slate-650 flex items-center gap-1">
                        <Train className="w-3.5 h-3.5 text-orange-500" />
                        <span>Train {train.trainNumber} • Coach {train.coachNumber} • Berth {train.berthNumber}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Value</p>
                      <p className="text-lg font-mono font-black text-slate-900">₹{enquiry.totalAmount}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyDetails(enquiry);
                        }}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-xl transition"
                        title="Copy enquiry details"
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-150 bg-slate-50/50 space-y-4">
                    
                    {/* Copy Success indicator */}
                    {copiedId === enquiry.id && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-2.5 rounded-xl text-center">
                        ✓ Booking Sheet Copied to Clipboard! You can now paste directly into WhatsApp.
                      </div>
                    )}

                    {/* Delivery & Train detailed statistics */}
                    {train && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-xl border border-slate-100">
                        <div className="space-y-1">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-orange-400" />
                            <span>Junction Hub</span>
                          </p>
                          <p className="text-xs font-bold text-slate-800">{train.junctionStation}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Date of Delivery</span>
                          </p>
                          <p className="text-xs font-bold text-slate-800 font-mono">{train.date}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Scheduled Arrival</span>
                          </p>
                          <p className="text-xs font-bold text-slate-800 font-mono">{train.time}</p>
                        </div>
                      </div>
                    )}

                    {/* Items Listed */}
                    <div className="space-y-2">
                      <p className="text-[10px] text-slate-450 font-bold uppercase tracking-wider">Ordered Menu Items</p>
                      <div className="bg-white border border-slate-100 rounded-xl divide-y divide-slate-100 px-3 py-1">
                        {enquiry.items.map((it) => (
                          <div key={it.menuItem.id} className="py-2.5 flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-800">
                              {it.menuItem.name} <span className="text-slate-400 font-normal">x {it.quantity}</span>
                            </span>
                            <span className="font-mono font-bold text-slate-750">
                              ₹{it.menuItem.price * it.quantity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* General notes */}
                    {enquiry.message && (
                      <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-100 text-xs">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Instructions</p>
                        <p className="text-slate-600 italic">"{enquiry.message}"</p>
                      </div>
                    )}

                    {/* Action buttons inside expanded card */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        {enquiry.status === 'Pending' && (
                          <button
                            onClick={() => onCancelEnquiry(enquiry.id)}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold px-3.5 py-2 rounded-xl text-xs transition border border-rose-200"
                            title="Cancel booking"
                          >
                            Cancel Subscriptions
                          </button>
                        )}

                        <button
                          onClick={() => {
                            const menuMsg = `*KKR Enterprises - Trains Catering & Services* 🍛🚂\n\n` +
                              `Hello *${enquiry.customerName}*,\n` +
                              `Here is our menu and price list for your reference:\n\n` +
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
                              `Please let us know your requirements. Thank you!`;
                            
                            const cleanPhone = enquiry.phone.replace(/\D/g, '');
                            const targetPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                            
                            window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(menuMsg)}`, '_blank');
                          }}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition border-b-2 border-emerald-700"
                          title="Send Menu to Customer via WhatsApp"
                        >
                          <span>Send Menu to Customer</span>
                        </button>
                      </div>

                      <div className="text-[10px] text-slate-400 leading-none">
                        Ref PNR: <span className="font-mono font-bold text-slate-500">{enquiry.trainDetails?.pnrNumber || 'N/A'}</span>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
