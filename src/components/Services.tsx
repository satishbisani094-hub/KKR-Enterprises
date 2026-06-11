import { Train, Users, CalendarDays, Utensils, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Train className="w-8 h-8 text-orange-500" />,
      title: 'Railway Catering Services',
      subtitle: 'Fresh Meals on the Move',
      desc: 'Our flagship service delivering freshly cooked thalis, warm tea, water bottles, and clean snacks directly to passengers in their train cabins at Secunderabad and key Telangana junctions.',
    },
    {
      icon: <Users className="w-8 h-8 text-emerald-500" />,
      title: 'Group Food Orders',
      subtitle: 'Bulk Catering Made Easy',
      desc: 'Traveling with family, school groups, wedding parties, or tour operators? We prepare and securely packet clean bulk meals for up to 500+ passengers with customized delivery schedules.',
    },
    {
      icon: <CalendarDays className="w-8 h-8 text-blue-500" />,
      title: 'Event Catering',
      subtitle: 'Railway Gathering Specialties',
      desc: 'From official railway-associated events, staff meet-ups, station celebrations to private family gatherings near Bhoiguda, we provide customized premium buffet and plated catering.',
    },
    {
      icon: <Utensils className="w-8 h-8 text-purple-500" />,
      title: 'Customized Meal Packages',
      subtitle: 'Tailored Diet Combos',
      desc: 'Choose your desired pairing of Veg, Egg, Chicken, and Fish meals. Switch chapatis with rich parotta, add additional curd containers, or customized low-oil preparations for elder groups.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-1/2 -right-1/4 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-orange-400 uppercase tracking-widest bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700/60">
            Professional Scope
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3">
            Our Trains Catering Offerings
          </h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            KKR Enterprises is fully equipped to cater to individual travelers, large tourist teams, and corporate bookings with specialized preparation routines.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              id={`service-card-${index}`}
              key={index}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800 hover:border-slate-750 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Corner hover flare */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-orange-500 to-emerald-500 rounded-full blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-550" />

              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl group-hover:bg-slate-800 group-hover:border-slate-700 transition duration-300 shrink-0">
                  {service.icon}
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-orange-400 font-bold tracking-wider font-mono uppercase">
                    {service.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Group discount banner */}
        <div className="mt-16 bg-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-500/10 p-3 rounded-full shrink-0">
              <HeartHandshake className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-lg font-black text-white">Are You Carrying a Tour Group?</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Get up to 15% discount on bulk train catering orders for marriage parties, student trips, and tours.
              </p>
            </div>
          </div>
          <a
            id="services-group-order-btn"
            href="#contact"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-2xl text-xs sm:text-sm tracking-wide transition duration-200 shrink-0 border-b-2 border-emerald-700"
          >
            Request Group Quote
          </a>
        </div>

      </div>
    </section>
  );
}
