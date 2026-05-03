import React from 'react';
import { motion } from 'motion/react';
import { User, ShoppingBag, Heart, MapPin, Settings as SettingsIcon, LogOut, Edit3, ChevronRight, Download, Package } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { PRODUCTS } from '@/src/constants';

export const UserProfile = () => {
  const location = useLocation();

  const menuItems = [
    { label: 'Profile', icon: User, path: '/profile' },
    { label: 'Order History', icon: ShoppingBag, path: '/profile/orders' },
    { label: 'Wishlist', icon: Heart, path: '/profile/wishlist' },
    { label: 'Saved Addresses', icon: MapPin, path: '/profile/addresses' },
    { label: 'Settings', icon: SettingsIcon, path: '/profile/settings' },
  ];

  return (
    <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Sidebar */}
        <aside className="w-full lg:w-72 bg-brand-charcoal/50 p-8 rounded-luxury gilt-border h-fit">
          <div className="flex flex-col items-center text-center space-y-6 mb-12">
            <div className="w-24 h-24 rounded-full gilt-border p-1 bg-brand-gold/10">
              <img src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2680&auto=format&fit=crop" className="w-full h-full rounded-full object-cover" />
            </div>
            <div>
              <h2 className="text-xl font-serif text-brand-ivory">Anupam Sharma</h2>
              <p className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em] mt-2">Gold Member</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <Link 
                key={item.label}
                to={item.path}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 rounded-luxury transition-all text-xs font-bold uppercase tracking-widest",
                   location.pathname === item.path ? "bg-brand-gold text-brand-charcoal" : "text-brand-ivory/40 hover:text-brand-gold hover:bg-brand-gold/5"
                )}
              >
                <item.icon size={18} /> {item.label}
              </Link>
            ))}
            <button className="flex items-center gap-4 px-6 py-4 rounded-luxury text-xs font-bold uppercase tracking-widest text-red-400 hover:bg-red-400/10 transition-all mt-4 border-t border-brand-gold/10 pt-8">
              <LogOut size={18} /> Logout
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-12">
           <div className="space-y-4">
             <h1 className="text-4xl font-serif text-brand-ivory">My Profile</h1>
             <div className="fade-divider w-40"></div>
           </div>

           <div className="bg-brand-charcoal/30 p-12 rounded-luxury gilt-border space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                  { label: 'Full Name', value: 'Anupam Sharma' },
                  { label: 'Email Address', value: 'anupam.sharma@email.com' },
                  { label: 'Phone Number', value: '+91 98765 43210' },
                  { label: 'Default Shipping', value: 'Juhu Beach, Mumbai' }
                ].map((info) => (
                  <div key={info.label} className="space-y-3 relative group">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold/60">{info.label}</span>
                    <div className="text-lg font-serif border-b border-brand-gold/10 pb-4">{info.value}</div>
                    <button className="absolute right-0 bottom-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity"><Edit3 size={14} /></button>
                  </div>
                ))}
              </div>
           </div>

           {/* Rewards Card */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="gold-gradient p-12 rounded-luxury relative overflow-hidden group"
           >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="space-y-6 flex-1">
                   <h3 className="text-2xl font-serif text-brand-charcoal uppercase tracking-widest">Anupam Gold Circle Rewards</h3>
                   <div className="flex flex-wrap gap-12">
                      <div>
                         <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60 block mb-1">Current Tier</span>
                         <span className="text-xl font-serif text-brand-charcoal">Gold Member</span>
                      </div>
                      <div>
                         <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60 block mb-1">Total Points</span>
                         <span className="text-xl font-serif text-brand-charcoal">2,500 pts</span>
                      </div>
                   </div>
                   <div className="pt-4 space-y-3">
                      <div className="w-full h-2 bg-brand-charcoal/10 rounded-full overflow-hidden">
                        <div className="w-1/2 h-full bg-brand-charcoal rounded-full"></div>
                      </div>
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60">
                        <span>2,500 pts</span>
                        <span>5,000 pts for Platinum</span>
                      </div>
                   </div>
                </div>
                <button className="px-10 py-4 bg-brand-charcoal text-brand-gold font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform">
                  View Benefits
                </button>
              </div>
           </motion.div>
        </div>
      </div>
    </main>
  );
};

export const OrderHistory = () => {
  return (
    <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
       <div className="space-y-12 mb-16 text-center">
         <h1 className="text-5xl font-serif text-brand-gold tracking-tight italic">Order History</h1>
         <div className="fade-divider mx-auto w-64"></div>
       </div>

       <div className="space-y-10 max-w-4xl mx-auto">
         {[
           { id: 'AJ-20231125', date: 'November 25, 2023', total: '1,45,000', status: 'Delivered' },
           { id: 'AJ-20231015', date: 'October 15, 2023', total: '85,500', status: 'Shipped' },
           { id: 'AJ-20230902', date: 'September 2, 2023', total: '2,10,000', status: 'Delivered' }
         ].map((order, idx) => (
           <motion.div 
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group gilt-border bg-brand-charcoal/30 p-10 rounded-luxury flex flex-col md:flex-row justify-between items-start md:items-center gap-12 hover:bg-brand-gold/5 transition-all"
           >
              <div className="space-y-2">
                 <div className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Order #{order.id}</div>
                 <h3 className="text-lg font-serif text-brand-ivory">{order.date}</h3>
                 <p className="text-xs text-brand-ivory/40 uppercase tracking-widest">{order.status}</p>
              </div>

              <div className="flex items-center gap-4">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="w-16 h-16 bg-brand-emerald-deep rounded-luxury gilt-border p-1">
                      <img src={PRODUCTS[i].image} className="w-full h-full object-cover rounded-luxury opacity-60" />
                   </div>
                 ))}
                 <div className="w-16 h-16 gilt-border rounded-luxury flex items-center justify-center text-[10px] text-brand-ivory/30 font-bold">+2</div>
              </div>

              <div className="flex flex-col items-end gap-4 w-full md:w-auto">
                 <div className="text-xl font-serif text-brand-gold">₹ {order.total}</div>
                 <Link to={`/order/${order.id}`} className="px-8 py-3 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[10px] font-bold uppercase tracking-widest rounded-luxury hover:bg-brand-gold hover:text-brand-charcoal transition-all">
                   View Details
                 </Link>
              </div>
           </motion.div>
         ))}
       </div>
    </main>
  );
};

export const OrderDetails = () => {
    return (
      <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
          <div className="text-center space-y-4 mb-20">
            <h1 className="text-4xl font-serif text-brand-gold uppercase tracking-[0.2em]">Detailed Order Information</h1>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-ivory/40">Order #AJ-782943 | Ordered on October 26, 2023</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-16">
            {/* Status Progress */}
            <div className="relative pt-8">
               <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-gold/20 -translate-y-1/2"></div>
               <div className="absolute top-1/2 left-0 w-full h-[3px] bg-gradient-to-r from-brand-gold to-brand-gold/20 -translate-y-1/2"></div>
               <div className="relative flex justify-between">
                  {[
                    { label: 'Processing', active: true },
                    { label: 'Shipped', active: true },
                    { label: 'Out for Delivery', active: true },
                    { label: 'Delivered', active: true, latest: true }
                  ].map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-4">
                       <div className={cn(
                         "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all shadow-xl",
                         step.active ? "bg-brand-gold border-brand-gold text-brand-charcoal shadow-brand-gold/20" : "bg-brand-charcoal border-brand-gold/20 text-brand-ivory/20"
                       )}>
                          {step.latest ? <CheckCircle size={20} /> : <div className="text-xs font-bold">{idx + 1}</div>}
                       </div>
                       <span className={cn("text-[10px] font-bold uppercase tracking-widest", step.active ? "text-brand-ivory" : "text-brand-ivory/20")}>{step.label}</span>
                    </div>
                  ))}
               </div>
            </div>

            {/* Items Table */}
            <div className="bg-brand-charcoal/30 gilt-border rounded-luxury overflow-hidden">
               <div className="p-8 border-b border-brand-gold/10">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-gold">Items in Your Order</h3>
               </div>
               <table className="w-full">
                  <tbody className="divide-y divide-brand-gold/5">
                    {[1, 2, 3].map((i) => (
                       <tr key={i} className="group">
                         <td className="p-8 w-32">
                           <div className="w-20 h-20 bg-brand-emerald-deep p-1 gilt-border rounded-luxury overflow-hidden">
                              <img src={PRODUCTS[i].image} className="w-full h-full object-cover rounded-luxury" />
                           </div>
                         </td>
                         <td className="p-8">
                            <h4 className="font-serif text-lg text-brand-ivory">{PRODUCTS[i].name}</h4>
                            <p className="text-[10px] text-brand-ivory/40 uppercase tracking-widest mt-1">18K Gold & GIA Diamonds</p>
                         </td>
                         <td className="p-8 text-right">
                           <div className="text-lg font-serif">₹ {PRODUCTS[i].price.toLocaleString()}</div>
                           <div className="text-[10px] text-brand-ivory/40 uppercase font-bold tracking-widest mt-1">Qty: 1</div>
                         </td>
                       </tr>
                    ))}
                  </tbody>
               </table>
               <div className="p-8 bg-brand-charcoal/50 border-t border-brand-gold/10 flex flex-col items-end space-y-3">
                  <div className="flex justify-between w-64 text-sm text-brand-ivory/60">
                     <span>Subtotal</span>
                     <span>₹ 6,60,000</span>
                  </div>
                  <div className="flex justify-between w-64 text-sm text-brand-ivory/60">
                     <span>Shipping (Insured)</span>
                     <span className="text-green-500 font-bold uppercase text-xs">Free</span>
                  </div>
                  <div className="flex justify-between w-64 text-sm text-brand-ivory/60 pb-4">
                     <span>Tax (GST 3%)</span>
                     <span>₹ 19,800</span>
                  </div>
                  <div className="flex justify-between w-64 text-xl font-serif text-brand-gold border-t border-brand-gold/20 pt-4">
                     <span>Total</span>
                     <span>₹ 6,79,800</span>
                  </div>
               </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 justify-between">
               <div className="flex-1 space-y-6">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold border-b border-brand-gold/10 pb-4">Shipping Address</h4>
                 <div className="flex gap-4">
                    <MapPin className="text-brand-gold mt-1" size={18} />
                    <div className="text-sm text-brand-ivory/60 leading-relaxed font-serif">
                       Mrs. Priya Sharma<br />
                       Oberoi Mansion, 12th Road, Juhu<br />
                       Mumbai, Maharashtra, 400049<br />
                       India
                    </div>
                 </div>
               </div>
               <div className="flex-1 space-y-6">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold border-b border-brand-gold/10 pb-4">Payment Method</h4>
                 <div className="flex gap-4">
                    <Package className="text-brand-gold mt-1" size={18} />
                    <div className="text-sm text-brand-ivory/60 leading-relaxed font-serif">
                       Visa ending in 4567<br />
                       <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-ivory/30">Transaction ID: TXN-902184</span>
                    </div>
                 </div>
               </div>
            </div>

            <button className="w-full py-6 gilt-border flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-gold hover:bg-brand-gold/5 transition-all">
               <Download size={18} /> Download Invoice PDF
            </button>
          </div>
      </main>
    );
};
