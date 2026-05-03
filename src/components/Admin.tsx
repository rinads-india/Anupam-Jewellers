import React from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users, FileText, Settings, Bell, Search, TrendingUp, TrendingDown, Clock, CheckCircle, PackageSearch } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { label: 'Products', icon: Package, path: '/admin/products' },
    { label: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
    { label: 'Customers', icon: Users, path: '/admin/customers' },
    { label: 'Content', icon: FileText, path: '/admin/content' },
    { label: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-brand-emerald-deep flex text-brand-ivory/90">
      {/* Sidebar */}
      <aside className="w-72 bg-brand-charcoal border-r border-brand-gold/10 flex flex-col p-8 fixed h-full z-20">
        <Link to="/" className="text-xl font-serif tracking-[0.2em] text-brand-gold mb-12">
          ANUPAM <span className="text-[10px] block tracking-[0.4em] text-brand-gold/40">ADMIN PANEL</span>
        </Link>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link 
              key={item.label}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-6 py-4 rounded-luxury transition-all group",
                location.pathname === item.path 
                  ? "bg-brand-gold text-brand-charcoal font-bold shadow-lg shadow-brand-gold/10" 
                  : "text-brand-ivory/40 hover:text-brand-gold hover:bg-brand-gold/5"
              )}
            >
              <item.icon size={20} />
              <span className="text-xs uppercase tracking-widest font-bold">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="pt-8 border-t border-brand-gold/10">
           <button className="w-full flex items-center gap-4 px-6 py-4 text-brand-ivory/40 hover:text-red-400 text-xs uppercase tracking-widest font-bold transition-all">
             <Clock size={20} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-72">
        {/* Top Header */}
        <header className="h-20 bg-brand-charcoal/30 backdrop-blur-md border-b border-brand-gold/10 flex items-center justify-between px-12 sticky top-0 z-10 w-full">
          <div className="relative">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ivory/20" size={18} />
             <input 
              type="text" 
              placeholder="Search administration..." 
              className="bg-brand-emerald-deep/30 border border-brand-gold/10 rounded-full py-2 pl-12 pr-6 text-xs w-96 focus:outline-none focus:border-brand-gold transition-colors"
             />
          </div>

          <div className="flex items-center gap-8">
            <button className="relative text-brand-ivory/60 hover:text-brand-gold transition-colors">
              <Bell size={22} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-brand-gold rounded-full border-2 border-brand-charcoal"></span>
            </button>
            <div className="flex items-center gap-4 border-l border-brand-gold/10 pl-8">
              <div className="text-right">
                <div className="text-xs font-bold uppercase tracking-widest text-brand-gold">Master Jeweller</div>
                <div className="text-[10px] text-brand-ivory/40">Administrator</div>
              </div>
              <div className="w-10 h-10 rounded-full gilt-border flex items-center justify-center p-0.5 bg-brand-gold/20">
                <img src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2680&auto=format&fit=crop" className="w-full h-full rounded-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-12">
          {children}
        </div>
      </div>
    </div>
  );
};

export const AdminDashboard = () => {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <h1 className="text-4xl font-serif text-brand-gold tracking-tight">Admin Panel Dashboard</h1>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-ivory/40">May 3, 2026</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Total Sales', value: '₹ 45,80,000', change: '+12%', trend: 'up' },
          { label: 'New Orders', value: '1,250', change: '+8%', trend: 'up' },
          { label: 'Total Visitors', value: '85,000', change: '-3%', trend: 'down' }
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
               "p-8 rounded-luxury space-y-6 flex flex-col justify-between gilt-border group hover:bg-brand-gold/5 transition-all",
               idx === 0 ? "gold-gradient text-brand-charcoal" : "bg-brand-charcoal/50"
            )}
          >
            <div className="flex justify-between items-start">
              <span className={cn("text-xs font-bold uppercase tracking-[0.2em]", idx === 0 ? "text-brand-charcoal/60" : "text-brand-gold")}>
                {stat.label}
              </span>
              {stat.trend === 'up' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-serif">{stat.value}</div>
              <div className={cn("text-[10px] font-bold uppercase tracking-widest", idx === 0 ? "text-brand-charcoal/40" : "text-green-400")}>
                {stat.change} from last month
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-brand-charcoal/50 rounded-luxury gilt-border overflow-hidden">
        <div className="p-8 border-b border-brand-gold/10 flex justify-between items-center">
          <h2 className="text-lg font-serif text-brand-gold uppercase tracking-widest">Recent Activity</h2>
          <button className="text-[10px] font-bold uppercase tracking-widest text-brand-ivory/40 hover:text-brand-gold transition-colors">View All Details</button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-brand-gold/10 text-left">
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Order ID</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Customer</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Status</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold text-right">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gold/5">
            {[
              { id: 'ORD-2304', name: 'Rahul Sharma', status: 'Shipped', time: '2 hours ago' },
              { id: 'ORD-2303', name: 'Priya Gupta', status: 'Pending', time: '3 hours ago' },
              { id: 'ORD-2302', name: 'Anil Kumble', status: 'Published', time: '1 day ago' },
              { id: 'ORD-2301', name: 'Zoya Khan', status: 'Processing', time: '1 day ago' }
            ].map((activity, idx) => (
              <tr key={idx} className="hover:bg-brand-gold/5 transition-colors">
                <td className="px-8 py-6 text-xs font-bold text-brand-gold">{activity.id}</td>
                <td className="px-8 py-6 text-sm text-brand-ivory/80 font-serif">{activity.name}</td>
                <td className="px-8 py-6">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest",
                    activity.status === 'Shipped' ? "bg-green-400/20 text-green-400" :
                    activity.status === 'Pending' ? "bg-brand-gold/20 text-brand-gold" :
                    "bg-blue-400/20 text-blue-400"
                  )}>
                    {activity.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-xs text-brand-ivory/40 text-right font-sans">{activity.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
