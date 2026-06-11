import { useState, useEffect } from 'react';
import { MenuItem, CartItem, Enquiry, TrainDetails } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Menu from './components/Menu';
import MenuDispatcher from './components/MenuDispatcher';
import Services from './components/Services';
import Tracker from './components/EnquiriesList';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';
import { MessageSquare, Phone, CheckCircle2, TicketCheck, Train, X } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [lastSubmittedEnquiry, setLastSubmittedEnquiry] = useState<Enquiry | null>(null);

  // Load past enquiries from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('kkr_enquiries');
      if (saved) {
        setEnquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Could not load enquiries from localStorage', e);
    }
  }, []);

  // Sync enquiries to localStorage
  const saveEnquiries = (updated: Enquiry[]) => {
    setEnquiries(updated);
    try {
      localStorage.setItem('kkr_enquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Could not save enquiries to localStorage', e);
    }
  };

  // Cart operations
  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.menuItem.id === item.id);
      if (idx > -1) {
        const cloned = [...prev];
        cloned[idx] = { ...cloned[idx], quantity: cloned[idx].quantity + 1 };
        return cloned;
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (item: MenuItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.menuItem.id === item.id);
      if (idx > -1) {
        const cloned = [...prev];
        if (cloned[idx].quantity > 1) {
          cloned[idx] = { ...cloned[idx], quantity: cloned[idx].quantity - 1 };
          return cloned;
        } else {
          return cloned.filter((c) => c.menuItem.id !== item.id);
        }
      }
      return prev;
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Submit order enquiry
  const handleOrderEnquiry = (details: {
    customerName: string;
    phone: string;
    trainDetails: TrainDetails;
    message: string;
  }) => {
    const totalAmount = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
    const newEnquiry: Enquiry = {
      id: `KKR-ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: details.customerName,
      phone: details.phone,
      trainDetails: details.trainDetails,
      items: [...cart],
      totalAmount,
      message: details.message,
      status: 'Pending',
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      type: 'Order',
    };

    const updated = [newEnquiry, ...enquiries];
    saveEnquiries(updated);
    setLastSubmittedEnquiry(newEnquiry);
    setShowSuccessToast(true);
    setCart([]); // Clear cart on checkout
  };

  // Submit general enquiry from contact form
  const handleGeneralEnquiry = (name: string, phone: string, msg: string) => {
    const newEnquiry: Enquiry = {
      id: `KKR-ENQ-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: name,
      phone,
      items: [],
      totalAmount: 0,
      message: msg,
      status: 'Pending',
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      type: 'General',
    };

    const updated = [newEnquiry, ...enquiries];
    saveEnquiries(updated);
    setLastSubmittedEnquiry(newEnquiry);
    setShowSuccessToast(true);
  };

  const handleCancelEnquiry = (id: string) => {
    const updated = enquiries.map((enq) => {
      if (enq.id === id) {
        return { ...enq, status: 'Cancelled' as const };
      }
      return enq;
    });
    saveEnquiries(updated);
  };

  const handleClearAllEnquiries = () => {
    if (window.confirm('Are you sure you want to clear your local order history?')) {
      saveEnquiries([]);
    }
  };

  // Generated images
  const heroImg = '/src/assets/images/railway_catering_hero_1781110848071.png';
  const mealsImg = '/src/assets/images/indian_veg_meal_1781110866284.png';
  const biryaniImg = '/src/assets/images/indian_biryani_1781110883576.png';
  const snacksImg = '/src/assets/images/indian_snacks_1781110899018.png';

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="app-root-container" className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-orange-500 selection:text-white">
      {/* 1. Header Navigation */}
      <Navbar cartItemCount={cartItemCount} onOpenCart={() => setIsCartOpen(true)} />

      {/* 2. Hero banner */}
      <Hero heroImage={heroImg} />

      {/* 4. Menu & Ordering tab list */}
      <Menu
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        mealsImage={mealsImg}
        biryaniImage={biryaniImg}
        snacksImage={snacksImg}
      />

      {/* WhatsApp Menu Auto-Dispatcher Tool */}
      <MenuDispatcher />

      {/* 3. About Us details */}
      <AboutUs />

      {/* 5. Services specifications */}
      <Services />

      {/* 7. Tracker segment of Local enquiries entries */}
      <Tracker
        enquiries={enquiries}
        onCancelEnquiry={handleCancelEnquiry}
        onClearAll={handleClearAllEnquiries}
      />

      {/* 8. Contact Segment with embed map */}
      <Contact onAddGeneralEnquiry={handleGeneralEnquiry} />

      {/* 9. Footer */}
      <Footer />

      {/* 10. Drawer shopping cart sheet */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onSubmitEnquiry={handleOrderEnquiry}
      />

      {/* 11. Floating WhatsApp shortcut button (bottom-right) */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/919603762339?text=Hello%20KKR%20Enterprises%20Catering%20Services%2C%20I%20have%20a%20food%20catering%20enquiry!"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl shadow-emerald-500/20 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white/20 animate-pulse group"
        title="Direct Chat with KKR Catering"
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </a>

      {/* 12. Success Receipt Modal */}
      {showSuccessToast && lastSubmittedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* backdrop */}
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setShowSuccessToast(false)} />
          
          {/* Modal box */}
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 shadow-2xl relative z-10 animate-scaleUp overflow-hidden">
            {/* Top design label */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-500" />

            <div className="text-center pt-4 space-y-3">
              <div className="bg-emerald-50 text-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900 leading-none">Booking Logged Offline</h3>
              <p className="text-xs text-slate-500">
                You have successfully recorded this dispatch sheet onto your app's local tracker.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-4 my-5 space-y-3.5 text-xs">
              <div className="flex justify-between items-center text-[10px] text-slate-450 uppercase tracking-widest font-mono">
                <span>Enquiry Sheet</span>
                <span className="font-bold">{lastSubmittedEnquiry.id}</span>
              </div>

              <div className="space-y-1 text-slate-800">
                <p className="font-bold">{lastSubmittedEnquiry.customerName}</p>
                <p className="font-mono text-slate-500">{lastSubmittedEnquiry.phone}</p>
                {lastSubmittedEnquiry.trainDetails && (
                  <p className="text-slate-600 flex items-center gap-1.5 pt-1">
                    <Train className="w-3.5 h-3.5 text-orange-500" />
                    <span>Train {lastSubmittedEnquiry.trainDetails.trainNumber} at {lastSubmittedEnquiry.trainDetails.junctionStation}</span>
                  </p>
                )}
              </div>

              {lastSubmittedEnquiry.items.length > 0 && (
                <div className="border-t border-slate-200/80 pt-3">
                  <p className="font-bold text-slate-500 text-[10px] uppercase tracking-wider mb-1.5">Delicacies list</p>
                  <div className="space-y-1">
                    {lastSubmittedEnquiry.items.map((it) => (
                      <div key={it.menuItem.id} className="flex justify-between font-medium">
                        <span>{it.menuItem.name} (x{it.quantity})</span>
                        <span className="font-mono font-bold">₹{it.menuItem.price * it.quantity}</span>
                      </div>
                    ))}
                    <div className="flex justify-between pt-2 border-t border-dashed border-slate-200 text-sm font-black text-slate-900">
                      <span>Total Value</span>
                      <span className="font-mono text-orange-600">₹{lastSubmittedEnquiry.totalAmount}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  const itemsText = lastSubmittedEnquiry.items
                    .map((it) => `• ${it.menuItem.name} (x${it.quantity})`)
                    .join('\n');
                  const contactText = `*KKR Catering Order Confirmation*\n` +
                    `Order ID: ${lastSubmittedEnquiry.id}\n` +
                    `Passenger Name: ${lastSubmittedEnquiry.customerName}\n` +
                    `Train No: ${lastSubmittedEnquiry.trainDetails?.trainNumber || ''}\n` +
                    `Coach/Seat: ${lastSubmittedEnquiry.trainDetails?.coachNumber || ''} / ${lastSubmittedEnquiry.trainDetails?.berthNumber || ''}\n` +
                    `Junction: ${lastSubmittedEnquiry.trainDetails?.junctionStation || ''}\n` +
                    `PNR Number: ${lastSubmittedEnquiry.trainDetails?.pnrNumber || ''}\n` +
                    `Items:\n${itemsText}\n` +
                    `Total Amount: ₹${lastSubmittedEnquiry.totalAmount}`;
                  
                  window.open(`https://wa.me/919603762339?text=${encodeURIComponent(contactText)}`, '_blank');
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer border-b-2 border-emerald-700"
              >
                <span>Resend Order on WhatsApp</span>
              </button>

              <button
                onClick={() => setShowSuccessToast(false)}
                className="w-full bg-slate-105 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-xs transition"
              >
                Close Receipt sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
