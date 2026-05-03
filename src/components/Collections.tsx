import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Filter, ChevronDown, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const Collections = () => {
  const [activeCategory, setActiveCategory] = React.useState('Diamond Earrings');
  const [priceRange, setPriceRange] = React.useState(150000);

  const categories = ['Diamond Studs', 'Diamond Earrings', 'Drop Earrings', 'Rings', 'Necklaces'];
  const materials = ['18K Yellow Gold', '18K Rose Gold', 'Platinum'];

  return (
    <main className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 space-y-12 shrink-0">
          <div>
            <h2 className="text-xl font-serif text-brand-gold tracking-[0.2em] uppercase mb-8">Refine Selection</h2>
            <div className="fade-divider mb-8"></div>

            {/* Category */}
            <div className="space-y-6 mb-12">
              <h3 className="text-[10px] font-bold tracking-widest uppercase text-brand-ivory/40 border-b border-brand-gold/10 pb-2">Category</h3>
              <div className="space-y-4">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div 
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "w-4 h-4 gilt-border rounded-sm flex items-center justify-center transition-all",
                        activeCategory === cat ? "bg-brand-gold border-brand-gold" : "group-hover:bg-brand-gold/10"
                      )}
                    >
                      {activeCategory === cat && <Check size={10} className="text-brand-charcoal font-bold" />}
                    </div>
                    <span className={cn(
                      "text-sm font-sans transition-colors",
                      activeCategory === cat ? "text-brand-gold" : "text-brand-ivory/60 hover:text-brand-ivory"
                    )}>
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Material */}
            <div className="space-y-6 mb-12">
              <h3 className="text-[10px] font-bold tracking-widest uppercase text-brand-ivory/40 border-b border-brand-gold/10 pb-2">Material</h3>
              <div className="space-y-4">
                {materials.map(mat => (
                  <label key={mat} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 gilt-border rounded-sm group-hover:bg-brand-gold/20 transition-all"></div>
                    <span className="text-sm font-sans text-brand-ivory/60 hover:text-brand-gold transition-colors">{mat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-6">
              <h3 className="text-[10px] font-bold tracking-widest uppercase text-brand-ivory/40 border-b border-brand-gold/10 pb-2">Price Range</h3>
              <div className="px-1">
                <input 
                  type="range" 
                  min="10000" 
                  max="500000" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-1 bg-brand-emerald-light appearance-none accent-brand-gold cursor-pointer"
                />
                <div className="flex justify-between mt-4 text-[10px] tracking-tighter text-brand-ivory/40 font-bold uppercase">
                  <span>₹ 10,000</span>
                  <span>₹ {priceRange.toLocaleString()}+</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-brand-gold/10 pb-8">
            <div className="space-y-4 max-w-xl">
              <h1 className="text-4xl font-serif text-brand-ivory tracking-tight">{activeCategory}</h1>
              <p className="text-sm text-brand-ivory/50 leading-relaxed">
                Elegance captured in the brilliant fire of curated diamonds, designed to be passed down through generations as modern heirlooms.
              </p>
            </div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-brand-gold uppercase bg-brand-emerald-light/30 px-4 py-2 border border-brand-gold/20">
              10 Masterpieces Found
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {PRODUCTS.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-brand-charcoal/30 gilt-border overflow-hidden gold-shimmer transition-transform duration-500 hover:-translate-y-2"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-brand-charcoal">
                  <img src={product.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 vignette"></div>
                  <button className="absolute top-4 right-4 p-2 rounded-full bg-brand-charcoal/40 backdrop-blur-md text-brand-gold gilt-border hover:bg-brand-gold hover:text-brand-charcoal transition-all">
                    <ShoppingBag size={18} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-lg text-brand-ivory group-hover:text-brand-gold transition-colors">{product.name}</h3>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-bold text-brand-gold">₹ {product.price.toLocaleString()}</span>
                    <Link 
                      to={`/product/${product.id}`}
                      className="text-[10px] font-bold uppercase tracking-widest text-brand-ivory/40 hover:text-brand-ivory border-b border-transparent hover:border-brand-ivory transition-all"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center gap-4">
            <button className="px-6 py-2 border border-brand-gold/20 text-[10px] tracking-widest uppercase font-bold text-brand-ivory/60 hover:text-brand-gold hover:border-brand-gold transition-all">Previous</button>
            <div className="flex items-center gap-2">
              {[1, 2, 3].map(n => (
                <button key={n} className={cn(
                  "w-8 h-8 font-serif text-sm transition-all",
                  n === 1 ? "bg-brand-gold text-brand-charcoal" : "hover:text-brand-gold"
                )}>
                  {n}
                </button>
              ))}
            </div>
            <button className="px-6 py-2 border border-brand-gold/20 text-[10px] tracking-widest uppercase font-bold text-brand-ivory/60 hover:text-brand-gold hover:border-brand-gold transition-all">Next</button>
          </div>
        </section>
      </div>
    </main>
  );
};
