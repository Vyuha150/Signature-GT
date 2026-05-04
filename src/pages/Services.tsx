import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { ArrowUpRight, BarChart3, Fingerprint, Ship, Truck, Wheat } from 'lucide-react';

const icons = [Ship, Wheat, Truck, Fingerprint, BarChart3];

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      <header className="px-6 md:px-12 mb-24 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block animate-pulse">Our Expertise</span>
          <h1 className="text-5xl md:text-8xl font-display mb-8">Full-Scale <span className="serif italic">Trade</span> Solutions.</h1>
          <p className="text-white/50 text-xl font-serif max-w-2xl mx-auto">
            From farm-to-port and desk-to-destination, we manage the intricate symphony of global commerce.
          </p>
        </div>
      </header>

      <section className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {SERVICES.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-12 bg-white/5 border border-white/5 hover:bg-gold-500 hover:text-navy-950 transition-all duration-500 ease-in-out cursor-default"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-12 rounded-full border border-white/20 group-hover:border-navy-950 flex items-center justify-center">
                    <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </div>
                  <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl font-display uppercase tracking-tight mb-6">{service.title}</h3>
                <p className="text-white/50 group-hover:text-navy-950/80 leading-relaxed mb-12 min-h-[3rem]">
                  {service.description}
                </p>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40 group-hover:opacity-100">
                  Phase 0{i + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 md:px-12 bg-black mt-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display mb-12 leading-tight">We don't just ship products; we <span className="serif italic">guard</span> reputations.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-gold-500 font-display text-4xl mb-2">99.9%</div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest">On-Time Delivery</p>
            </div>
            <div className="text-center">
              <div className="text-gold-500 font-display text-4xl mb-2">ISO 9001</div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest">Quality Certified</p>
            </div>
            <div className="text-center">
              <div className="text-gold-500 font-display text-4xl mb-2">Zero</div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest">Risk Exposure</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
