import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, Truck, MapPin, ChevronRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/src/constants';

const Input = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold tracking-widest uppercase text-brand-ivory/40">{label}</label>
    <input 
      {...props}
      className="w-full bg-brand-emerald-deep/30 border-b border-brand-gold/20 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors text-brand-ivory"
    />
  </div>
);

export const Checkout = () => {
  return (
    <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-3xl font-serif text-brand-gold tracking-[0.2em] uppercase mb-16 border-b border-brand-gold/20 pb-8">Secure Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Checkout Forms */}
        <div className="flex-1 space-y-12">
          {/* Section 1: Shipping Address */}
          <section className="space-y-8">
            <div className="flex items-center gap-4 text-brand-gold">
              <div className="w-8 h-8 rounded-full gilt-border flex items-center justify-center text-xs font-bold">1</div>
              <h2 className="text-xl font-serif uppercase tracking-widest">Shipping Address</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-brand-charcoal/30 p-8 rounded-luxury gilt-border">
              <div className="md:col-span-2"><Input label="Full Name" placeholder="Anupam Sharma" /></div>
              <div className="md:col-span-2"><Input label="Address Line 1" placeholder="Oberoi Mansion, 12th Road" /></div>
              <div className="md:col-span-2"><Input label="Address Line 2 (Optional)" placeholder="Juhu Beach" /></div>
              <Input label="City" placeholder="Mumbai" />
              <Input label="State" placeholder="Maharashtra" />
              <Input label="Postcode" placeholder="400049" />
              <Input label="Phone Number" placeholder="+91 98765 43210" />
            </div>
          </section>

          {/* Section 2: Delivery Method */}
          <section className="space-y-8">
            <div className="flex items-center gap-4 text-brand-gold">
              <div className="w-8 h-8 rounded-full gilt-border flex items-center justify-center text-xs font-bold">2</div>
              <h2 className="text-xl font-serif uppercase tracking-widest">Delivery Method</h2>
            </div>
            
            <div className="space-y-4 bg-brand-charcoal/30 p-8 rounded-luxury gilt-border">
              {[
                { name: 'Standard Shipping', price: 'Free', time: '3-5 Business Days' },
                { name: 'Express Shipping', price: '₹ 500', time: '1-2 Business Days' }
              ].map((method) => (
                <label key={method.name} className="flex items-center justify-between p-4 border border-brand-gold/10 rounded-luxury hover:border-brand-gold transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <input type="radio" name="delivery" className="accent-brand-gold" defaultChecked={method.price === 'Free'} />
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-brand-ivory uppercase tracking-widest">{method.name}</div>
                      <div className="text-[10px] text-brand-ivory/40 uppercase">{method.time}</div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-brand-gold">{method.price}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Section 3: Payment */}
          <section className="space-y-8">
            <div className="flex items-center gap-4 text-brand-gold">
              <div className="w-8 h-8 rounded-full gilt-border flex items-center justify-center text-xs font-bold">3</div>
              <h2 className="text-xl font-serif uppercase tracking-widest">Payment Information</h2>
            </div>
            
            <div className="bg-brand-charcoal/30 p-8 rounded-luxury gilt-border space-y-8">
              <div className="flex items-center gap-4 border-b border-brand-gold/10 pb-6">
                <div className="px-4 py-2 bg-brand-ivory/5 border border-brand-gold/40 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Credit Card</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-ivory/30">UPI / Net Banking</div>
              </div>

              <div className="space-y-8">
                <Input label="Card Number" placeholder="XXXX XXXX XXXX XXXX" />
                <div className="grid grid-cols-2 gap-8">
                  <Input label="Expiry Date" placeholder="MM / YY" />
                  <Input label="CVV" placeholder="123" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-96 shrink-0">
          <div className="sticky top-32 space-y-8">
            <div className="bg-brand-charcoal/50 gilt-border p-8 rounded-luxury space-y-8">
              <h2 className="text-xl font-serif text-brand-gold tracking-widest uppercase">Order Summary</h2>
              
              <div className="space-y-6 max-h-64 overflow-y-auto pr-4 scrollbar-thin">
                {PRODUCTS.slice(0, 2).map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-brand-charcoal rounded-luxury overflow-hidden gilt-border shrink-0">
                      <img src={item.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-xs font-serif text-brand-ivory truncate">{item.name}</h4>
                      <p className="text-[10px] text-brand-gold">₹ {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="fade-divider"></div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-brand-ivory/60">
                  <span>Subtotal</span>
                  <span>₹ 2,43,000</span>
                </div>
                <div className="flex justify-between text-brand-ivory/60">
                  <span>Shipping</span>
                  <span className="text-brand-gold">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-brand-ivory pt-4 border-t border-brand-gold/10">
                  <span>Grand Total</span>
                  <span className="text-brand-gold font-serif">₹ 2,43,000</span>
                </div>
              </div>

              <button className="w-full py-6 gold-gradient text-brand-charcoal font-bold uppercase tracking-[0.3em] text-xs rounded-luxury flex items-center justify-center shadow-2xl shadow-brand-gold/10 active:scale-95 transition-transform">
                Place Order <ChevronRight size={18} className="ml-2" />
              </button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-brand-ivory/40 uppercase tracking-widest">
                <Lock size={12} /> Secure SSL Checkout
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
