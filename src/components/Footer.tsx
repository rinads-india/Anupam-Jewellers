import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-brand-emerald-deep border-t border-brand-gold/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="space-y-6">
            <h3 className="text-xl font-serif tracking-widest text-brand-gold">ANUPAM JEWELLERS</h3>
            <p className="text-sm text-brand-ivory/50 leading-relaxed max-w-xs">
              Crafting legacies since 1978. Every piece in our collection is a testament to timeless beauty and artisanal excellence.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-brand-gold font-bold">Contact</h4>
            <div className="space-y-4 text-sm text-brand-ivory/60">
              <a href="tel:+919074054558" className="flex items-center gap-3 hover:text-brand-gold transition-colors">
                <Phone size={14} /> +91 90740 54558
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="mt-1 flex-shrink-0" />
                <span>Near Kambipalam, Muthuvattoor - Guruvayur Road, West Nada.</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
           <div className="space-y-6">
            <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-brand-gold font-bold">Follow Us</h4>
            <div className="flex items-center gap-4 text-brand-ivory/60">
              <a href="#" className="p-2 border border-brand-ivory/10 rounded-full hover:border-brand-gold hover:text-brand-gold transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 border border-brand-ivory/10 rounded-full hover:border-brand-gold hover:text-brand-gold transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 border border-brand-ivory/10 rounded-full hover:border-brand-gold hover:text-brand-gold transition-all"><Twitter size={18} /></a>
              <a href="#" className="p-2 border border-brand-ivory/10 rounded-full hover:border-brand-gold hover:text-brand-gold transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-brand-gold font-bold">Policies</h4>
            <ul className="space-y-3 text-xs tracking-widest uppercase text-brand-ivory/50">
              <li><Link to="/policy" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-gold transition-colors">Terms of Service</Link></li>
              <li><Link to="/shipping" className="hover:text-brand-gold transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>
        </div>

        <div className="fade-divider mb-12"></div>
        
        <div className="text-center">
          <p className="text-[10px] tracking-[0.3em] font-serif uppercase text-brand-ivory/30">
            © 2024 ANUPAM JEWELLERS. THE MODERN HEIRLOOM.
          </p>
        </div>
      </div>
    </footer>
  );
};
