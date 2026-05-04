import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCT_DETAILS } from '../constants';
import WatermarkedImage from '../components/WatermarkedImage';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const allProducts = Object.entries(PRODUCT_DETAILS).map(([slug, details]) => ({
    slug,
    ...details
  }));

  const filteredProducts = activeCategory === 'all' 
    ? allProducts 
    : allProducts.filter(p => p.category === PRODUCT_CATEGORIES.find(c => c.id === activeCategory)?.title);

  return (
    <div className="pt-32 pb-24">
      <header className="px-6 md:px-12 mb-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">Product Catalog</span>
            <h1 className="text-5xl md:text-7xl font-display">Global <span className="serif italic">Harvest.</span></h1>
          </div>
          <p className="text-white/40 max-w-sm text-sm border-l border-white/10 pl-6 h-fit py-2">
            Explore our curated selection of premium agricultural commodities, sourced directly from the world's most fertile regions.
          </p>
        </div>
      </header>

      {/* Filter Bar */}
      <section className="px-6 md:px-12 mb-12">
        <div className="max-w-7xl mx-auto border-y border-white/5 py-6 flex flex-wrap gap-4 items-center justify-center md:justify-start">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${activeCategory === 'all' ? 'bg-gold-500 text-navy-950' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
          >
            All Collections
          </button>
          {PRODUCT_CATEGORIES.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${activeCategory === cat.id ? 'bg-gold-500 text-navy-950' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.slug}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group"
              >
                <Link to={`/products/${product.slug}`} className="block">
                  <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-sm bg-white/5">
                    <WatermarkedImage 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 z-10">
                      <span className="px-3 py-1 bg-black/80 backdrop-blur-md text-[8px] uppercase tracking-widest text-gold-500 rounded-sm">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-display uppercase tracking-wider mb-2 group-hover:text-gold-500 transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/40 text-[10px] uppercase tracking-widest">Origin: {product.origin}</p>
                    <ArrowRight className="w-4 h-4 text-gold-500 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
