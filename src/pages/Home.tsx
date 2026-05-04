import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Globe, ShieldCheck, Factory, Sprout, ArrowRight } from 'lucide-react';
import { APP_CONFIG, PRODUCT_CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import WatermarkedImage from '../components/WatermarkedImage';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col md:flex-row items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-navy-950/70 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1494412574743-0194856f0210?q=80&w=2000" 
            alt="Global Trade Hero"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="w-full md:w-3/5 pl-12 flex flex-col justify-center gap-6 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-gold-500 text-[12px] uppercase tracking-[0.4em] block mb-2 font-medium">
              Established 2012 • Global Reach
            </span>
            <h1 className="text-6xl md:text-8xl font-light leading-[0.9] tracking-tighter text-white font-display">
              Where <span className="italic font-serif text-slate-300">Source</span> <br /> 
              Meets <span className="gold-text-gradient">Destination</span>.
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-slate-400 max-w-md leading-relaxed font-sans"
          >
            Signature Global Trade facilitates seamless international commerce between regional agricultural hubs and the world's most demanding markets.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4 mt-4"
          >
            <Link 
              to="/request-quote" 
              className="px-8 py-4 bg-gold-500 text-black font-bold text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-gold-400 transition-all"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/register-farmer" 
              className="px-8 py-4 bg-blue-900/30 border border-blue-500/30 text-blue-400 font-bold text-xs uppercase tracking-widest hover:bg-blue-900/50 transition-all"
            >
              Register as Farmer
            </Link>
          </motion.div>
        </div>

        {/* Categories Grid - Theme styled cards */}
        <div className="w-full md:w-2/5 flex flex-col justify-center pr-12 gap-4 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            {PRODUCT_CATEGORIES.concat([{ id: 'all', title: 'Catalog', description: 'Explore Inventory', items: [] }]).slice(0, 4).map((cat, idx) => (
              <Link 
                key={cat.id} 
                to="/products"
                className={cn(
                  "group relative p-6 flex flex-col justify-between aspect-square border transition-all duration-500",
                  idx === 3 
                    ? "bg-gold-500 border-gold-500 text-black" 
                    : "bg-white/5 border-white/10 hover:border-gold-500/50 text-white"
                )}
              >
                <div className={cn("text-xs font-mono tracking-tighter", idx === 3 ? "text-black/60" : "text-gold-500")}>
                  {idx === 3 ? "VIEW ALL" : `0${idx + 1}/06`}
                </div>
                <div>
                  <h3 className={cn("text-xl font-light mb-1", idx === 3 ? "text-black font-bold" : "text-white")}>{cat.title}</h3>
                  <p className={cn("text-[10px] uppercase tracking-wider", idx === 3 ? "text-black/60" : "text-slate-500")}>
                    {idx === 3 ? "Full Catalog 2024" : cat.items.slice(0, 2).join(", ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl mb-4">Our Premium Collections</h2>
            <p className="text-white/40 uppercase tracking-[0.2em] text-[10px]">Sourced with Precision | Delivered with Pride</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <motion.div 
                key={cat.id}
                whileHover={{ y: -10 }}
                className="group relative h-[500px] overflow-hidden rounded-sm border border-white/5"
              >
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-navy-950/60 transition-colors group-hover:bg-navy-950/40 z-10" />
                  <WatermarkedImage 
                    src={
                      idx === 0 ? "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2000" :
                      idx === 1 ? "https://images.unsplash.com/photo-1596450514735-3004313f8c85?q=80&w=2000" :
                      "https://images.unsplash.com/photo-1596003906949-67221c37965c?q=80&w=2000"
                    } 
                    alt={cat.title} 
                    className="w-full h-full group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                  <span className="text-gold-500 font-display text-[10px] uppercase tracking-widest mb-2">Category {idx + 1}</span>
                  <h3 className="text-2xl font-display mb-4 text-white uppercase tracking-tight">{cat.title}</h3>
                  <p className="text-white/60 text-sm mb-6 line-clamp-2">{cat.description}</p>
                  <Link 
                    to="/products" 
                    className="text-white text-[10px] uppercase tracking-widest font-bold flex items-center group-hover:text-gold-500"
                  >
                    Explore Catalog <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Trade Workflow */}
      <section className="py-24 bg-navy-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-gold-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">Engineered for Efficiency</span>
              <h2 className="text-4xl md:text-6xl font-display leading-tight">The Signature <span className="serif italic">Workflow</span></h2>
            </div>
            <p className="text-white/50 text-sm md:max-w-xs leading-relaxed border-l border-gold-500/30 pl-6">
              Our systematic approach ensures that every transaction is transparent, secure, and optimized for speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { icon: Sprout, title: "Ethical Sourcing", desc: "Partnership with verified farmers ensuring sustainable cultivation." },
              { icon: ShieldCheck, title: "Quality Audit", desc: "Rigorous laboratory testing for purity, moisture, and grade." },
              { icon: Factory, title: "Custom Packaging", desc: "Tailored branding and packaging solutions for retail and bulk." },
              { icon: Globe, title: "Global Logistics", desc: "Multi-modal shipping across continents with real-time tracking." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group mb-4">
                    <step.icon className="w-8 h-8 text-gold-500 transition-transform group-hover:scale-110" />
                  </div>
                  <span className="text-white/20 font-display text-4xl block absolute top-2 right-0">0{i + 1}</span>
                </div>
                <h4 className="text-xl font-display mb-4 uppercase tracking-wide">{step.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Stats */}
      <section className="py-24 border-y border-white/5 relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Partner Farmers", value: "2,500+" },
              { label: "Spices Exported", value: "50k Tons" },
              { label: "Market Reach", value: "35 Countries" },
              { label: "Quality Rating", value: "A+ Tier" }
            ].map((stat, i) => (
              <div key={i}>
                <span className="block text-4xl md:text-6xl font-display font-bold gold-text-gradient mb-2">{stat.value}</span>
                <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-7xl mb-12 leading-tight">Ready to <span className="serif italic">Bridge</span> the Gap?</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link to="/request-quote" className="w-full md:w-auto px-12 py-5 gold-gradient text-navy-950 font-bold uppercase text-[10px] tracking-widest rounded-full">
              Initiate Trade Inquiry
            </Link>
            <Link to="/contact" className="w-full md:w-auto px-12 py-5 border border-white/10 hover:border-gold-500 text-white font-bold uppercase text-[10px] tracking-widest rounded-full transition-all">
              Consult with Experts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
