import { TESTIMONIALS } from '../data';
import { Star, Quote, Train } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-100">
            Passenger Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            What Train Officers & Passengers Say
          </h2>
          <p className="text-xs text-slate-500 mt-2">
            Read real stories from daily travelers who scheduled lunches on their journeys across Telangana.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              id={`testi-card-${review.id}`}
              key={review.id}
              className="bg-slate-50 border border-slate-100 rounded-3xl p-8 relative flex flex-col justify-between hover:shadow-xl hover:shadow-orange-500/[0.02] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Giant quote mark decorator */}
              <div className="absolute top-6 right-6 text-orange-500/10">
                <Quote className="w-10 h-10 transform rotate-180" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-750 font-medium text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Reviewer Meta */}
              <div className="border-t border-slate-200/65 pt-5 mt-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-tr from-slate-900 to-slate-850 rounded-xl flex items-center justify-center text-white font-mono font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">{review.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">{review.date}</p>
                  
                  {/* Trip detail */}
                  <div className="flex items-center gap-1 text-[11px] text-orange-600 font-bold mt-1.5 font-sans">
                    <Train className="w-3.5 h-3.5" />
                    <span>{review.trip}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* FSSAI trust badge section */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-600 rounded-3xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-emerald-500/10">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-black tracking-tight flex items-center justify-center md:justify-start gap-2">
              <span>🛡️</span>
              <span>ISO 22000 & FSSAI Standards Compliant</span>
            </h4>
            <p className="text-xs text-emerald-100">
              Our kitchens are strictly inspected for hygiene. We use only high-grade refined oils, certified grains, and premium RO-purified water.
            </p>
          </div>
          <div className="bg-white/10 select-none px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase border border-white/15">
            HYGIENE GRADE: A+
          </div>
        </div>

      </div>
    </section>
  );
}
