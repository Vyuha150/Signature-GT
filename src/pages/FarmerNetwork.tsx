import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sprout, TrendingUp, ShieldCheck, Handshake, ChevronRight } from 'lucide-react';
import WatermarkedImage from '../components/WatermarkedImage';

export default function FarmerNetwork() {
  return (
    <div className="pt-32 pb-24">
      <header className="px-6 md:px-12 mb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">Our Foundation</span>
            <h1 className="text-5xl md:text-8xl font-display mb-8">Empowering <span className="serif italic">Growers.</span></h1>
            <p className="text-white/60 text-xl font-serif leading-relaxed mb-12">
              At Signature Global Trade, we believe that the soul of trade lies in the soil. Our Farmer Network is a premium partnership program designed to uplift small and marginal farmers by providing consistent global market access and fair pricing.
            </p>
            <Link 
              to="/register-farmer" 
              className="px-10 py-5 gold-gradient text-navy-950 font-bold uppercase text-[10px] tracking-widest rounded-full inline-flex items-center"
            >
              Join the Network
              <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/5 mt-12">
              <WatermarkedImage 
                src="https://images.unsplash.com/photo-1595062584113-f6619177a4c0?q=80&w=2000" 
                alt="Farmer Partnership"
                className="w-full h-full"
              />
            </div>
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/5">
              <WatermarkedImage 
                src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2000" 
                alt="Sustainable Crops"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="bg-black py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display mb-4">Why Partner With Us?</h2>
            <div className="w-24 h-px bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: TrendingUp, title: "Fair Pricing", desc: "We eliminate intermediaries, ensuring that more value stays with the farmer." },
              { icon: ShieldCheck, title: "Payment Security", desc: "Transparent and immediate settlement cycles for all successful procurements." },
              { icon: Sprout, title: "Modern Farming", desc: "Expert guidance on sustainable practices and high-yield organic methods." },
              { icon: Handshake, title: "Long-term Trust", desc: "Multi-season purchase agreements that provide financial stability." }
            ].map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center mb-8 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-500">
                  <p.icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-display uppercase tracking-widest mb-4">{p.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto border border-white/10 p-12 md:p-20 relative overflow-hidden bg-navy-900/50 rounded-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full -mr-16 -mt-16" />
          <h2 className="text-3xl md:text-5xl font-display mb-8 text-center">Registration Process</h2>
          <div className="space-y-12">
            {[
              { title: "Application", desc: "Submit your details via our premium digital registration desk." },
              { title: "Verification", desc: "Our field experts visit your farm to verify crop quality and land records." },
              { title: "Agreement", desc: "Mutual signing of MOU detailing procurement rates and quality benchmarks." },
              { title: "Procurement", desc: "Scheduled pickup and instant digital payment upon quality approval." }
            ].map((step, i) => (
              <div key={i} className="flex gap-8 items-start">
                <div className="w-10 h-10 rounded-full border border-gold-500 flex items-center justify-center text-gold-500 font-display shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-xl font-display uppercase tracking-wide mb-2">{step.title}</h4>
                  <p className="text-white/50 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link 
              to="/register-farmer" 
              className="w-full md:w-auto px-12 py-5 gold-gradient text-navy-950 font-bold uppercase text-[10px] tracking-widest rounded-full inline-block"
            >
              Start Registration
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
