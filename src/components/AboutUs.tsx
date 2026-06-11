import { ChefHat, PackageCheck, Award, Flame, Zap, ShieldCheck } from 'lucide-react';

export default function AboutUs() {
  const reasons = [
    {
      icon: <Flame className="w-6 h-6 text-orange-500" />,
      title: 'Freshly Prepared Food',
      desc: 'Cooked fresh on the tawa and stovetop just hours before your train arrives at the station. No cold storing or stale leftovers.',
    },
    {
      icon: <PackageCheck className="w-6 h-6 text-emerald-500" />,
      title: 'Hygienic Packaging',
      desc: 'Wrapped in food-grade material, anti-leak containers, and heat-retaining thermoboxes to guarantee germ-free clean food.',
    },
    {
      icon: <ChefHat className="w-6 h-6 text-yellow-500" />,
      title: 'Railway Catering Experts',
      desc: 'Decades of experience delivering hot food to moving passenger cabins. We know train times, platforms, and coaches inside out.',
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      title: 'Quick & Timely Delivery',
      desc: 'We map trains and track delays. Our representatives are stationed directly on the platforms to hand over meals instantly.',
    },
    {
      icon: <Award className="w-6 h-6 text-purple-500" />,
      title: 'Affordable Prices',
      desc: 'Top quality train thalis starting from just ₹70, and authentic dum biryani from ₹35. Premium food that fits every wallet.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-teal-500" />,
      title: 'Customer Satisfaction',
      desc: 'Highly rated by thousands of travelers across Telangana. Your satisfaction is the absolute engine of our business.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-40 -mr-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100 rounded-full blur-3xl opacity-40 -ml-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block bg-orange-100 text-orange-700 font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              Trusted Food Partner
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Pioneers of Premium <br />
              Railway Food Delivery
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              KKR Enterprises Trains Catering & Services specializes in providing quality meals and snacks for train passengers. We focus on hygiene, freshness, affordability, and timely service. Our mission is to ensure every traveler enjoys delicious food during their journey.
            </p>
            <div className="p-5 bg-orange-50 border-l-4 border-orange-500 rounded-r-2xl shadow-sm">
              <p className="italic text-slate-700 font-medium">
                "We don't just supply food; we deliver a taste of home to your train coach seat so you can travel comfortingly."
              </p>
              <p className="text-xs text-orange-600 font-semibold mt-2">— Founder, KKR Enterprises</p>
            </div>
          </div>

          {/* Grid Reasons Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-black text-slate-900">Why Choose KKR Catering?</h3>
              <p className="text-xs text-slate-500 mt-1">Our commitment to catering perfection in every thali box</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div
                  id={`why-choose-card-${index}`}
                  key={index}
                  className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/[0.03] transition-all duration-300 flex gap-4"
                >
                  <div className="bg-slate-50 p-3 rounded-xl h-max shrink-0 border border-slate-100">
                    {reason.icon}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-base">{reason.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
