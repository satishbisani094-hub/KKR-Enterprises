import { useState } from 'react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data';
import { Check, Plus, Minus, Info, Leaf, Sparkles, Flame } from 'lucide-react';

interface MenuProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  mealsImage: string;
  biryaniImage: string;
  snacksImage: string;
}

type TabType = 'All' | 'Meals' | 'Biryani' | 'Snacks' | 'Beverages';

export default function Menu({
  cart,
  onAddToCart,
  onRemoveFromCart,
  mealsImage,
  biryaniImage,
  snacksImage,
}: MenuProps) {
  const [activeTab, setActiveTab] = useState<TabType>('All');

  const categories: { label: string; value: TabType; icon: string }[] = [
    { label: 'All Delicacies', value: 'All', icon: '🍽️' },
    { label: 'Thali Meals', value: 'Meals', icon: '🍛' },
    { label: 'Aromatic Biryani', value: 'Biryani', icon: '🍚' },
    { label: 'Quick Snacks', value: 'Snacks', icon: '🥟' },
    { label: 'Beverages', value: 'Beverages', icon: '🥤' },
  ];

  const filteredItems = activeTab === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeTab);

  const getCartQuantity = (itemId: string) => {
    const found = cart.find((c) => c.menuItem.id === itemId);
    return found ? found.quantity : 0;
  };

  const getCategoryImage = (category: string) => {
    switch (category) {
      case 'Meals': return mealsImage;
      case 'Biryani': return biryaniImage;
      case 'Snacks': return snacksImage;
      default: return snacksImage;
    }
  };

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'Meals': return { bg: 'bg-orange-500/10', text: 'text-orange-600', border: 'border-orange-500/20' };
      case 'Biryani': return { bg: 'bg-yellow-500/10', text: 'text-yellow-600', border: 'border-yellow-500/20' };
      case 'Snacks': return { bg: 'bg-emerald-500/10', text: 'text-emerald-600', border: 'border-emerald-500/20' };
      default: return { bg: 'bg-blue-500/10', text: 'text-blue-600', border: 'border-blue-500/20' };
    }
  };

  return (
    <section id="menu" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full py-1 px-3 text-xs font-bold text-emerald-700 mb-3 uppercase tracking-wider">
            <Leaf className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
            <span>FSSAI Certified Cooking Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Explore Our Railway Menu
          </h2>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            Freshly prepared, budget-friendly, delicious meals packed in spill-proof hot boxes. Select your dishes and add passenger details in the order bin!
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              id={`menu-tab-btn-${cat.value.toLowerCase()}`}
              key={cat.value}
              onClick={() => setActiveTab(cat.value)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 transform active:scale-95 ${
                activeTab === cat.value
                  ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 scale-105'
                  : 'bg-slate-105 text-slate-600 hover:bg-slate-200 border border-slate-100 hover:border-slate-300'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Category-wise Layout with Images next to the food list */}
        <div className="space-y-16">
          {/* Loop over major categories that are currently active */}
          {(['Meals', 'Biryani', 'Snacks', 'Beverages'] as const).map((catName) => {
            // Include category if it fits active tab
            if (activeTab !== 'All' && activeTab !== catName) return null;

            const categoryItems = MENU_ITEMS.filter((i) => i.category === catName);
            const theme = getCategoryTheme(catName);

            return (
              <div id={`menu-category-block-${catName.toLowerCase()}`} key={catName} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4 border-t border-slate-100 first:border-none">
                
                {/* Category Graphic Banner (LHS) */}
                <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 p-6 rounded-3xl border border-slate-100/80 relative overflow-hidden group">
                  <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm border border-slate-100 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
                    <span>Popular {catName === 'Meals' ? 'Thalis' : catName}</span>
                  </div>
                  
                  <div className="space-y-3 relative z-10">
                    <span className={`inline-block font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full ${theme.bg} ${theme.text} ${theme.border}`}>
                      {catName} Specialities
                    </span>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">
                      {catName === 'Meals' && 'Traditional Thali Combos'}
                      {catName === 'Biryani' && 'Hyderabadi Dum Biryani'}
                      {catName === 'Snacks' && 'Crispy Rail-Travel Snacks'}
                      {catName === 'Beverages' && 'Pure Mineral Hydration'}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                      {catName === 'Meals' && 'Complete wholesome lunches featuring fresh whole wheat chapatis, premium basmati rice, curries, and house-made Indian pickles.'}
                      {catName === 'Biryani' && 'Infused with aromatic spices and mint leaves, slow dum-cooked to seal in juices. Delicious travel fuel is ready!'}
                      {catName === 'Snacks' && 'Tasty triangular samosas and whole wheat tawa chapatis prepared hot on the go for quick bites during stops.'}
                      {catName === 'Beverages' && 'Clean, chilled mineral water cases delivered securely to keep your entire travel squad fully hydrated.'}
                    </p>
                  </div>

                  {/* Generated category image */}
                  <div className="mt-6 rounded-2xl overflow-hidden relative border border-slate-200/80 shadow-md">
                    <img
                      src={getCategoryImage(catName)}
                      alt={`${catName} cater items`}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                  </div>
                </div>

                {/* Category Items List (RHS) */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                  {categoryItems.map((item) => {
                    const quantity = getCartQuantity(item.id);

                    return (
                      <div
                        id={`menu-item-row-${item.id}`}
                        key={item.id}
                        className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                          quantity > 0
                            ? 'bg-orange-50/50 border-orange-200/70 shadow-lg shadow-orange-500/[0.02]'
                            : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-md'
                        }`}
                      >
                        {/* Food Details */}
                        <div className="space-y-2 max-w-xl">
                          <div className="flex items-center gap-2">
                            {/* Veg / Non-veg custom bullet */}
                            <span
                              className={`flex items-center gap-1 text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded border ${
                                item.isVeg
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border-rose-200'
                              }`}
                              title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                            >
                              <span className={`w-2.5 h-2.5 rounded-full inline-block ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                              <span>{item.isVeg ? 'VEG' : 'NON-VEG'}</span>
                            </span>

                            {quantity > 0 && (
                              <span className="bg-orange-500 text-white text-[10px] font-bold py-0.5 px-2 rounded-full uppercase tracking-wider flex items-center gap-1">
                                <Check className="w-2.5 h-2.5" /> Ordered
                              </span>
                            )}
                          </div>

                          <h4 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                            {item.name}
                          </h4>
                          
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Pricing & Cart Action Side */}
                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto p-3 sm:p-0 bg-slate-50 sm:bg-transparent rounded-xl border border-slate-100 sm:border-none">
                          <div className="text-left sm:text-right pb-1">
                            <span className="text-xs text-slate-400 font-medium">Price</span>
                            <div className="text-xl font-mono font-black text-slate-900 flex items-center gap-0.5">
                              <span>₹</span>
                              <span>{item.price}</span>
                            </div>
                          </div>

                          {/* Cart Button with Quantity Controllers */}
                          <div className="mt-2">
                            {quantity === 0 ? (
                              <button
                                id={`add-to-cart-btn-${item.id}`}
                                onClick={() => onAddToCart(item)}
                                className="flex items-center gap-1 bg-slate-900 hover:bg-orange-500 text-white hover:text-white font-bold py-2 px-4 rounded-xl text-xs transition-all duration-200 shadow-md active:scale-95 border-b-2 border-slate-950 hover:border-orange-600"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add to Order</span>
                              </button>
                            ) : (
                              <div className="flex items-center border-2 border-orange-500 rounded-xl bg-white overflow-hidden shadow-sm">
                                <button
                                  id={`decrease-cart-btn-${item.id}`}
                                  onClick={() => onRemoveFromCart(item)}
                                  className="p-1 px-3 bg-orange-50 text-orange-600 hover:bg-orange-100 transition active:scale-90 font-bold"
                                  title="Reduce quantity"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-4 text-sm font-black text-slate-900 font-mono">
                                  {quantity}
                                </span>
                                <button
                                  id={`increase-cart-btn-${item.id}`}
                                  onClick={() => onAddToCart(item)}
                                  className="p-1 px-3 bg-orange-550 text-white hover:bg-orange-600 transition active:scale-90 font-bold"
                                  title="Increase quantity"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

        {/* Dynamic CTA Strip */}
        {cart.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl w-[90%] max-w-lg flex items-center justify-between gap-4 animate-bounce">
            <div className="text-white">
              <p className="text-[11px] text-orange-400 font-bold uppercase tracking-widest font-mono">My Order Bin</p>
              <p className="text-sm font-bold mt-0.5">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} Items Selected
              </p>
            </div>
            <button
              onClick={() => {
                const element = document.getElementById('navbar-root');
                if (element) {
                  // Trigger open cart
                  const btn = document.getElementById('cart-btn-nav-desktop') || document.getElementById('cart-btn-nav-mobile');
                  btn?.click();
                }
              }}
              className="bg-orange-500 hover:bg-orange-450 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition duration-200 cursor-pointer shadow-md shadow-orange-500/10"
            >
              Fill Passenger Details & Order
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
