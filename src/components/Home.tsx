import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/src/constants';

export const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://plus.unsplash.com/premium_photo-1678822002302-39088667605d?q=80&w=2670&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-60"
            alt="Hero Jewelry"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-emerald-deep via-brand-emerald-deep/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl space-y-8"
          >
            <h1 className="text-5xl lg:text-7xl font-serif text-brand-ivory leading-tight">
              Timeless Elegance, <br />
              <span className="italic text-brand-gold">Trusted Forever</span>
            </h1>
            <p className="text-lg text-brand-ivory/70 font-sans max-w-lg leading-relaxed">
              Explore our curated collection of fine jewelry, where every piece tells a story of heritage and masterful craftsmanship.
            </p>
            <Link 
              to="/collections" 
              className="inline-flex items-center gap-3 px-10 py-4 gold-gradient text-brand-charcoal font-bold rounded-luxury hover:scale-105 transition-transform gold-shimmer uppercase tracking-widest text-sm"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent animate-pulse"></div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-32 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl font-serif text-brand-gold uppercase tracking-widest">Our Collections</h2>
            <div className="fade-divider mx-auto w-40"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Gold', desc: 'Timeless warmth and purity.', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2670&auto=format&fit=crop' },
              { name: 'Diamonds', desc: 'Eternal brilliance and clarity.', img: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?q=80&w=2670&auto=format&fit=crop' },
              { name: 'Silver', desc: 'Modern grace and versatility.', img: 'https://images.unsplash.com/photo-1535632066927-ab7ca9b50051?q=80&w=2672&auto=format&fit=crop' }
            ].map((cat, idx) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative aspect-square rounded-full p-1 border border-brand-gold/20 hover:border-brand-gold transition-colors"
              >
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <img src={cat.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 blur-[1px] group-hover:blur-0" />
                  <div className="absolute inset-0 bg-brand-emerald-deep/60 flex flex-col items-center justify-center text-center p-8">
                    <h3 className="text-2xl font-serif text-brand-gold mb-2">{cat.name}</h3>
                    <p className="text-xs text-brand-ivory/60 tracking-widest uppercase mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{cat.desc}</p>
                    <Link to="/collections" className="text-[10px] tracking-[0.3em] font-bold text-brand-ivory hover:text-brand-gold uppercase flex items-center gap-2">
                      Explore <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section className="py-32 bg-brand-emerald-deep">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif text-brand-gold uppercase tracking-widest">New Arrivals</h2>
              <div className="fade-divider w-40"></div>
            </div>
            <Link to="/collections" className="text-xs font-bold tracking-widest uppercase text-brand-ivory/60 hover:text-brand-gold transition-colors flex items-center gap-2">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PRODUCTS.slice(0, 6).map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group gilt-border bg-brand-charcoal/50 rounded-luxury overflow-hidden gold-shimmer"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-brand-charcoal">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 vignette"></div>
                  <button className="absolute top-4 right-4 p-2 rounded-full bg-brand-charcoal/40 backdrop-blur-md text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-all">
                    <motion.div whileTap={{ scale: 0.8 }}><ShoppingBag size={20} /></motion.div>
                  </button>
                </div>
                <div className="p-6 text-center space-y-4">
                  <h3 className="font-serif text-xl text-brand-ivory">{product.name}</h3>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-brand-gold font-bold">₹ {product.price.toLocaleString()}</span>
                    <Link 
                      to={`/product/${product.id}`}
                      className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-ivory/40 hover:text-brand-gold transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
