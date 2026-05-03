import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, Heart, Share2, ShieldCheck, Gem, Star, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { PRODUCTS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [selectedSize, setSelectedSize] = React.useState('7');
  const [quantity, setQuantity] = React.useState(1);
  const [activeTab, setActiveTab] = React.useState<'details' | 'shipping' | 'reviews'>('details');

  const sizes = ['6', '7', '8', '9', '10'];

  return (
    <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Media Gallery */}
        <div className="flex-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-brand-charcoal rounded-luxury overflow-hidden gilt-border"
          >
            <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square bg-brand-charcoal rounded-luxury overflow-hidden gilt-border cursor-pointer hover:border-brand-gold transition-all opacity-50 hover:opacity-100">
                <img src={product.image} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 space-y-10">
          <div className="space-y-4">
            <nav className="text-[10px] font-bold tracking-widest uppercase text-brand-ivory/40 flex items-center gap-2">
              <Link to="/collections">Collections</Link> / <span>{product.category}</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl font-serif text-brand-ivory">{product.name}</h1>
            <div className="flex items-center gap-6">
              <span className="text-2xl font-bold text-brand-gold">₹ {product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-lg text-brand-ivory/30 line-through">₹ {product.oldPrice.toLocaleString()}</span>
              )}
            </div>
          </div>

          <div className="fade-divider"></div>

          <p className="text-sm text-brand-ivory/60 leading-relaxed">
            {product.description} This exquisite piece is a symbol of eternal sophistication, crafted with meticulous attention to detail and GIA certified quality.
          </p>

          {/* Size Selection */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold tracking-widest uppercase text-brand-ivory/40">Select Size</span>
              <button className="text-[10px] font-bold text-brand-gold uppercase underline tracking-widest">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-4">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "w-12 h-12 flex items-center justify-center font-sans transition-all border",
                    selectedSize === size 
                      ? "bg-brand-gold border-brand-gold text-brand-charcoal font-bold" 
                      : "border-brand-gold/20 text-brand-ivory hover:border-brand-gold"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-6 pt-4">
            <div className="flex gap-4">
              <button className="flex-1 py-5 gold-gradient text-brand-charcoal font-bold uppercase tracking-[0.2em] text-xs rounded-luxury gold-shimmer transition-transform active:scale-95">
                Add to Bag
              </button>
              <button className="px-5 border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10 transition-all rounded-luxury flex items-center justify-center">
                <Heart size={20} />
              </button>
            </div>
            <div className="flex items-center justify-center gap-8 text-[10px] font-bold text-brand-ivory/40 uppercase tracking-widest">
              <button className="flex items-center gap-2 hover:text-brand-gold transition-colors"><Share2 size={14} /> Share</button>
              <button className="flex items-center gap-2 hover:text-brand-gold transition-colors"><ShieldCheck size={14} /> Certified</button>
            </div>
          </div>

          {/* Accordion Sections */}
          <div className="space-y-px border-t border-brand-gold/10 pt-8">
            {[
              { id: 'details', label: 'Product Details', content: 'Handcrafted in 18k yellow gold. Weight: 8.5g. Diamond quality: VVS, Color: G. GIA Certified.' },
              { id: 'shipping', label: 'Shipping & Returns', content: 'Free insured overnight shipping on all orders. 30-day hassle-free returns.' },
              { id: 'reviews', label: 'Customer Reviews', content: '4.9/5 based on 24 reviews.' }
            ].map((section) => (
              <div key={section.id} className="border-b border-brand-gold/10">
                <button 
                  onClick={() => setActiveTab(activeTab === section.id as any ? undefined : section.id as any)}
                  className="w-full py-6 flex items-center justify-between group"
                >
                  <span className="text-xs font-serif font-bold uppercase tracking-[0.2em] text-brand-ivory/80 group-hover:text-brand-gold transition-colors">{section.label}</span>
                  {activeTab === section.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <AnimatePresence>
                  {activeTab === section.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-sm text-brand-ivory/50 leading-relaxed font-sans">{section.content}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 opacity-60">
            {[
              { icon: ShieldCheck, text: 'Secure Payment' },
              { icon: Gem, text: 'Real Diamonds' },
              { icon: Star, text: 'Legacy Craft' },
              { icon: RefreshCw, text: 'Hassle-free Exchange' }
            ].map((badge, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 text-center">
                <badge.icon size={20} className="text-brand-gold" />
                <span className="text-[8px] font-bold uppercase tracking-widest">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
