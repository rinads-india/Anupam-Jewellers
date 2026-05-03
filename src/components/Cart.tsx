import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/src/constants';

export const Cart = () => {
  const cartItems = [
    { ...PRODUCTS[0], qty: 1 },
    { ...PRODUCTS[1], qty: 2 }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Item List */}
        <div className="flex-1 space-y-12">
          <div className="flex justify-between items-baseline border-b border-brand-gold/10 pb-8">
            <h1 className="text-4xl font-serif text-brand-ivory">Shopping Bag</h1>
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">{cartItems.length} Items</span>
          </div>

          <div className="space-y-8">
            {cartItems.map((item) => (
              <motion.div 
                key={item.id}
                layout
                className="flex flex-col sm:flex-row gap-8 pb-8 border-b border-brand-gold/5 items-start sm:items-center"
              >
                <div className="w-32 aspect-square bg-brand-charcoal rounded-luxury overflow-hidden gilt-border shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 space-y-2">
                  <h3 className="font-serif text-xl text-brand-ivory">{item.name}</h3>
                  <p className="text-xs text-brand-ivory/40 uppercase tracking-widest">{item.category}</p>
                </div>

                <div className="w-full sm:w-auto flex items-center justify-between sm:gap-12">
                   <div className="flex items-center border border-brand-gold/20 rounded-luxury overflow-hidden">
                    <button className="p-2 hover:bg-brand-gold/10 text-brand-gold transition-colors"><Minus size={14} /></button>
                    <span className="px-4 font-bold text-sm">{item.qty}</span>
                    <button className="p-2 hover:bg-brand-gold/10 text-brand-gold transition-colors"><Plus size={14} /></button>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-brand-gold">₹ {(item.price * item.qty).toLocaleString()}</div>
                    <button className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors mt-1 font-bold">Remove</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <Link to="/collections" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-ivory/40 hover:text-brand-gold transition-colors">
            Continue Shopping <ArrowRight size={14} />
          </Link>
        </div>

        {/* Summary Sidebar */}
        <aside className="w-full lg:w-96 space-y-8 shrink-0">
          <div className="bg-brand-charcoal/50 gilt-border p-8 rounded-luxury space-y-8">
            <h2 className="text-xl font-serif text-brand-gold tracking-widest uppercase">Summary</h2>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-brand-ivory/60">
                <span>Subtotal</span>
                <span>₹ {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-brand-ivory/60">
                <span>Taxes (GST 3%)</span>
                <span>₹ {(subtotal * 0.03).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-brand-ivory/60">
                <span>Shipping</span>
                <span className="text-green-500 font-bold">FREE</span>
              </div>
            </div>

            <div className="fade-divider"></div>

            <div className="space-y-4">
              <div className="flex justify-between text-lg font-bold text-brand-ivory">
                <span>Total</span>
                <span className="text-2xl text-brand-gold">₹ {(subtotal * 1.03).toLocaleString()}</span>
              </div>
              <p className="text-[10px] text-brand-ivory/40 uppercase text-center tracking-widest">Estimated delivery: 2-3 business days</p>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="PROMO CODE" 
                  className="w-full bg-brand-emerald-deep/40 border-b border-brand-gold/20 py-3 text-xs tracking-widest px-1 focus:outline-none focus:border-brand-gold placeholder:text-brand-ivory/20"
                />
                <button className="absolute right-0 bottom-3 text-[10px] font-bold text-brand-gold uppercase tracking-widest hover:text-brand-ivory transition-colors">Apply</button>
              </div>

              <Link 
                to="/checkout" 
                className="flex items-center justify-center w-full py-5 gold-gradient text-brand-charcoal text-center font-bold uppercase tracking-[0.2em] text-xs rounded-luxury gold-shimmer shadow-lg shadow-brand-gold/5"
              >
                Checkout <Lock size={14} className="ml-2 mb-1" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
