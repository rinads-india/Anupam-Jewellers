import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export const Header = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAdminPage) return null;

  return (
    <header className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b",
      isScrolled ? "bg-brand-emerald-deep/90 backdrop-blur-md py-4 border-brand-gold/20" : "bg-transparent py-6 border-transparent"
    )}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-serif tracking-[0.2em] text-brand-gold">
            ANUPAM <span className="text-xs block tracking-[0.5em] text-brand-gold/60">JEWELLERS</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {['Home', 'Collections', 'About', 'Contact'].map((item) => (
              <Link 
                key={item} 
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className={cn(
                  "font-serif text-sm tracking-widest uppercase transition-all hover:text-brand-gold",
                  location.pathname === (item === 'Home' ? '/' : `/${item.toLowerCase()}`) 
                    ? "text-brand-gold border-b border-brand-gold/40 pb-1" 
                    : "text-brand-ivory/70"
                )}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 text-brand-gold">
          <button className="hover:scale-110 transition-transform"><Search size={22} /></button>
          <button className="hover:scale-110 transition-transform"><Heart size={22} /></button>
          <Link to="/cart" className="hover:scale-110 transition-transform relative">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-brand-gold text-brand-charcoal text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </Link>
          <Link to="/profile" className="hover:scale-110 transition-transform"><User size={22} /></Link>
          
          <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-emerald-deep z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8 items-center">
              {['Home', 'Collections', 'About', 'Contact'].map((item) => (
                <Link 
                  key={item} 
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-widest uppercase text-brand-ivory"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
