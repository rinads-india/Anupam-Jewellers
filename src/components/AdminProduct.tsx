import React from 'react';
import { Search, Plus, Filter, Edit, Trash2, ChevronDown, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';

export const AdminInventory = () => {
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <h1 className="text-4xl font-serif text-brand-gold tracking-tight">Product Inventory Management</h1>
        <Link to="/admin/products/new" className="px-8 py-4 gold-gradient text-brand-charcoal text-xs font-bold uppercase tracking-widest rounded-luxury hover:scale-105 transition-transform flex items-center gap-2">
          <Plus size={16} /> Add New Product
        </Link>
      </div>

      <div className="flex gap-8">
        <div className="relative flex-1">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-ivory/20" size={18} />
          <input 
            type="text" 
            placeholder="Search products by name or SKU..." 
            className="w-full bg-brand-charcoal/50 border border-brand-gold/10 px-16 py-4 rounded-luxury text-sm focus:outline-none focus:border-brand-gold transition-colors"
          />
        </div>
        <button className="px-8 py-4 bg-brand-charcoal/50 gilt-border text-xs uppercase tracking-widest font-bold text-brand-ivory/60 hover:text-brand-gold flex items-center gap-3">
          Category <ChevronDown size={14} />
        </button>
        <button className="px-8 py-4 bg-brand-charcoal/50 gilt-border text-xs uppercase tracking-widest font-bold text-brand-ivory/60 hover:text-brand-gold flex items-center gap-3">
          Status <ChevronDown size={14} />
        </button>
      </div>

      <div className="bg-brand-charcoal/50 rounded-luxury gilt-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-brand-gold/10 text-left">
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Thumbnail</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Name</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">SKU</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Category</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold">Price</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold text-center">Status</th>
              <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-gold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gold/5">
            {PRODUCTS.map((prod, idx) => (
              <tr key={prod.id} className="hover:bg-brand-gold/5 transition-colors group">
                <td className="px-8 py-4">
                  <div className="w-16 h-16 bg-brand-emerald-deep rounded-luxury overflow-hidden border border-brand-gold/10">
                    <img src={prod.image} className="w-full h-full object-cover" />
                  </div>
                </td>
                <td className="px-8 py-4 font-serif text-sm">
                  {prod.name}
                </td>
                <td className="px-8 py-4 text-xs font-mono text-brand-ivory/40">AJ-RG-00{idx + 1}</td>
                <td className="px-8 py-4 text-xs uppercase tracking-widest text-brand-gold/60">{prod.category}</td>
                <td className="px-8 py-4 text-sm font-bold text-brand-gold">₹ {prod.price.toLocaleString()}</td>
                <td className="px-8 py-4 text-center">
                   <div className="flex items-center justify-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
                     <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">Active</span>
                   </div>
                </td>
                <td className="px-8 py-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => setIsEditModalOpen(true)}
                      className="p-3 bg-brand-emerald-deep/40 text-brand-gold border border-brand-gold/10 rounded-luxury hover:bg-brand-gold hover:text-brand-charcoal transition-all"
                    >
                      <Edit size={16} />
                    </button>
                    <button className="p-3 bg-brand-emerald-deep/40 text-red-400 border border-red-400/10 rounded-luxury hover:bg-red-400 hover:text-brand-charcoal transition-all">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal Overlay (Placeholder) */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
              onClick={() => setIsEditModalOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl bg-brand-emerald-deep rounded-2xl gilt-border overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-brand-gold/10 flex justify-between items-center">
                <h3 className="text-xl font-serif text-brand-gold">Edit Product: Eternal Gold Ring</h3>
                <button onClick={() => setIsEditModalOpen(false)} className="text-brand-gold/40 hover:text-brand-gold text-2xl">&times;</button>
              </div>
              <div className="p-12 h-[600px] overflow-y-auto space-y-12 scrollbar-thin">
                <div className="grid grid-cols-2 gap-12">
                  <div className="space-y-8">
                     <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Product Name</label>
                       <input type="text" defaultValue="Eternal Gold Ring" className="w-full bg-brand-charcoal/30 border-b border-brand-gold/20 py-4 focus:outline-none focus:border-brand-gold" />
                     </div>
                     <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Category</label>
                       <select className="w-full bg-brand-charcoal/30 border-b border-brand-gold/20 py-4 focus:outline-none focus:border-brand-gold">
                         <option>Rings</option>
                         <option>Necklaces</option>
                       </select>
                     </div>
                  </div>
                  <div className="space-y-8">
                     <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Regular Price (₹)</label>
                       <input type="text" defaultValue="25,000" className="w-full bg-brand-charcoal/30 border-b border-brand-gold/20 py-4 focus:outline-none focus:border-brand-gold" />
                     </div>
                     <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Inventory Status</label>
                       <div className="flex items-center gap-4 py-4">
                         <span className="text-xs uppercase tracking-widest text-green-500">In Stock</span>
                         <input type="checkbox" defaultChecked className="accent-brand-gold" />
                       </div>
                     </div>
                  </div>
                </div>
              </div>
              <div className="p-8 bg-brand-charcoal border-t border-brand-gold/10 flex justify-end gap-4">
                 <button onClick={() => setIsEditModalOpen(false)} className="px-12 py-4 border border-brand-gold/20 text-xs uppercase tracking-widest font-bold text-brand-ivory/60">Cancel</button>
                 <button onClick={() => setIsEditModalOpen(false)} className="px-12 py-4 gold-gradient text-brand-charcoal text-xs uppercase tracking-widest font-bold">Save Changes</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const AdminCreateProduct = () => {
  return (
    <div className="space-y-20 max-w-5xl">
       <div className="space-y-4">
         <h1 className="text-5xl font-serif text-brand-gold tracking-tight italic">Create New Product Listing</h1>
         <div className="fade-divider w-80"></div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
         {/* General Info */}
         <div className="space-y-12">
            <h2 className="text-xl font-serif text-brand-gold/80 uppercase tracking-widest border-b border-brand-gold/10 pb-6 flex items-center justify-between">
              General Information <CheckCircle className="text-green-500/40" size={20} />
            </h2>
            <div className="space-y-10">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Product Title</label>
                <input type="text" className="w-full bg-transparent border-b border-brand-gold/20 py-4 text-lg focus:outline-none focus:border-brand-gold" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Description</label>
                <textarea rows={6} className="w-full bg-brand-charcoal/20 border border-brand-gold/10 p-6 rounded-luxury focus:outline-none focus:border-brand-gold resize-none" />
              </div>
            </div>

            <h2 className="text-xl font-serif text-brand-gold/80 uppercase tracking-widest border-b border-brand-gold/10 pb-6 pt-12">Pricing & Inventory</h2>
            <div className="grid grid-cols-2 gap-10">
               <div className="space-y-2">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Retail Price (₹)</label>
                 <input type="text" placeholder="e.g. 1,50,000" className="w-full bg-transparent border-b border-brand-gold/20 py-4 focus:outline-none focus:border-brand-gold" />
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">SKU (ID)</label>
                 <input type="text" placeholder="AJ-PROD-001" className="w-full bg-transparent border-b border-brand-gold/20 py-4 focus:outline-none focus:border-brand-gold" />
               </div>
            </div>
         </div>

         {/* Media */}
         <div className="space-y-12">
             <h2 className="text-xl font-serif text-brand-gold/80 uppercase tracking-widest border-b border-brand-gold/10 pb-6">Product Media</h2>
             <div className="aspect-square bg-brand-charcoal/40 border-2 border-dashed border-brand-gold/20 rounded-luxury flex flex-col items-center justify-center p-12 text-center group hover:border-brand-gold transition-all cursor-pointer">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-full bg-brand-gold/5 text-brand-gold mb-6 border border-brand-gold/10"
                >
                  <Plus size={48} />
                </motion.div>
                <p className="text-sm font-serif text-brand-ivory/60 leading-relaxed max-w-xs">
                  Drag and drop high-resolution product imagery here. Supporting JPG, PNG, and TIFF formats. 
                </p>
                <button className="mt-8 px-8 py-3 gilt-border text-[10px] font-bold uppercase tracking-widest text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-all">Select Files</button>
             </div>
             
             <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="aspect-square bg-brand-charcoal rounded-luxury border border-brand-gold/10 overflow-hidden relative group">
                    <img src={PRODUCTS[i].image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    <button className="absolute top-2 right-2 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={12} /></button>
                  </div>
                ))}
             </div>
         </div>
       </div>

       <div className="flex gap-6 justify-end pt-12 border-t border-brand-gold/10">
         <button className="px-16 py-6 border border-brand-gold/20 text-xs uppercase tracking-widest font-bold text-brand-ivory/60 hover:text-brand-gold transition-all">Save Draft</button>
         <button className="px-16 py-6 gold-gradient text-brand-charcoal font-bold uppercase tracking-widest text-xs rounded-luxury gold-shimmer">Publish Listing</button>
       </div>
    </div>
  );
};
