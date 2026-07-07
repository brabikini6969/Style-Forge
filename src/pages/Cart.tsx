import { CartItem, Order } from "@/src/types";
import { formatPrice } from "@/src/lib/utils";
import { Trash2, ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/src/lib/firebase";
import { useState, FormEvent } from "react";
import { motion } from "motion/react";

export default function Cart({ cart, onRemove, onClear }: { cart: CartItem[], onRemove: (idx: number) => void, onClear: () => void }) {
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '' });

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  async function handleCheckout(e: FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;
    
    setIsCheckingOut(true);
    try {
      const order: Order = {
        customerName: customerInfo.name,
        email: customerInfo.email,
        items: cart,
        total,
        status: 'pending',
        createdAt: serverTimestamp()
      };
      
      await addDoc(collection(db, "orders"), order);
      onClear();
      alert("Order placed successfully! Thank you for choosing Style Forge.");
      navigate("/");
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-display mb-6">Your bag is empty.</h2>
        <p className="text-gray-500 mb-12">Looks like you haven't added anything yet.</p>
        <Link 
          to="/" 
          className="inline-block bg-brand-primary text-white px-12 py-4 text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-12 border-b border-gray-100 pb-8">
            <h1 className="text-4xl font-display font-medium">Shopping Bag</h1>
            <span className="text-sm text-gray-400 font-medium">{cart.length} Items</span>
          </div>

          <div className="space-y-12">
            {cart.map((item, idx) => (
              <motion.div 
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key={`${item.id}-${idx}`} 
                className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-8 pb-12 border-b border-gray-50 last:border-0"
              >
                <div className="w-full sm:w-32 aspect-[3/4] bg-brand-secondary">
                  <img src={item.imageUrl || 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800'} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest mb-1">{item.name}</h3>
                      <p className="text-xs text-gray-500 mb-4">{item.category}</p>
                    </div>
                    <p className="text-sm font-bold">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center space-x-8 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <div className="flex items-center space-x-2">
                      <span>Size:</span>
                      <span className="text-brand-primary">{item.selectedSize}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>Qty:</span>
                      <span className="text-brand-primary">{item.quantity}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-end">
                  <button 
                    onClick={() => onRemove(idx)}
                    className="text-gray-300 hover:text-brand-accent transition-colors flex items-center space-x-2"
                  >
                    <Trash2 size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Remove</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <Link to="/" className="inline-flex items-center space-x-2 mt-12 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-primary transition-colors">
            <ArrowLeft size={16} />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-brand-secondary p-8 sticky top-32">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 pb-4 border-b border-gray-200">Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600 font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <span className="text-sm font-bold uppercase tracking-widest">Total</span>
                <span className="text-xl font-display font-medium">{formatPrice(total)}</span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-6">
              <div className="space-y-4">
                <input 
                  required
                  placeholder="Full Name"
                  value={customerInfo.name}
                  onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})}
                  className="w-full bg-white border-b border-gray-200 px-2 py-3 text-xs focus:outline-none focus:border-brand-accent"
                />
                <input 
                  required
                  type="email"
                  placeholder="Email Address"
                  value={customerInfo.email}
                  onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})}
                  className="w-full bg-white border-b border-gray-200 px-2 py-3 text-xs focus:outline-none focus:border-brand-accent"
                />
              </div>

              <button 
                disabled={isCheckingOut}
                className="w-full bg-brand-primary text-white py-5 text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors disabled:opacity-50"
              >
                {isCheckingOut ? 'Forging Order...' : 'Secure Checkout'}
              </button>
            </form>

            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3 text-[10px] text-gray-500 uppercase tracking-widest">
                <ShieldCheck size={14} className="text-brand-accent" />
                <span>Encrypted Security</span>
              </div>
              <div className="flex items-center space-x-3 text-[10px] text-gray-500 uppercase tracking-widest">
                <Truck size={14} className="text-brand-accent" />
                <span>Carbon-neutral Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
