import { motion } from 'motion/react';
import { Target, Eye, Award, Users } from 'lucide-react';
import { APP_CONFIG } from '../constants';
import WatermarkedImage from '../components/WatermarkedImage';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      {/* Introduction */}
      <section className="px-6 md:px-12 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">Our Legacy</span>
              <h1 className="text-5xl md:text-7xl font-display mb-8 leading-tight">Beyond <span className="serif italic">Borders.</span> Above Expectations.</h1>
              <div className="space-y-6 text-white/70 leading-relaxed text-lg font-serif">
                <p>
                  Founded on the principles of integrity and excellence, Signature Global Trade has emerged as a titan in the international agricultural trade corridor. We are not just a trading company; we are architects of global supply chains.
                </p>
                <p>
                  Our journey began with a simple observation: the world's finest produce often fails to reach the discerning consumer due to fragmented logistics and inconsistent quality benchmarks. We bridge this divide.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/5] rounded-lg overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gold-500/10 group-hover:bg-transparent transition-colors z-10" />
              <WatermarkedImage 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000" 
                alt="Corporate Office"
                className="w-full h-full grayscale group-hover:grayscale-0"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-black py-24 px-6 md:px-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-12 bg-navy-950/50 rounded-2xl border border-white/5">
            <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center mb-8">
              <Eye className="text-gold-500 w-6 h-6" />
            </div>
            <h2 className="text-3xl font-display mb-6 uppercase tracking-wider">Our Vision</h2>
            <p className="text-white/60 leading-relaxed font-serif text-lg">
              To be the most trusted global conduit for agricultural excellence, transforming the way the world perceives quality, traceability, and sustainability in trade.
            </p>
          </div>
          <div className="p-12 bg-navy-950/50 rounded-2xl border border-white/5">
            <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center mb-8">
              <Target className="text-gold-500 w-6 h-6" />
            </div>
            <h2 className="text-3xl font-display mb-6 uppercase tracking-wider">Our Mission</h2>
            <p className="text-white/60 leading-relaxed font-serif text-lg">
              To empower local agricultural ecosystems through strategic technology and market access while delivering uncompromising premium goods to international buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/3 aspect-[3/4] rounded-sm overflow-hidden border border-gold-500/20 p-2">
              <WatermarkedImage 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000" 
                alt="Founder"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="w-full md:w-2/3">
              <span className="text-gold-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">Leadership</span>
              <h2 className="text-4xl font-display mb-2">Marcus Vance</h2>
              <p className="text-gold-500 text-sm uppercase tracking-widest mb-8">Founder & Chief Visionary</p>
              <div className="space-y-6 text-white/50 italic font-serif text-xl border-l-2 border-gold-500/30 pl-8 py-4">
                <p>
                  "In the world of trade, proximity is secondary to trust. We built Signature GT to ensure that even the smallest farmer can feed the farthest city, without compromising on his dignity or our quality."
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="flex items-center space-x-4">
                  <Award className="text-gold-500 w-8 h-8" />
                  <div>
                    <h4 className="text-white font-bold text-sm">20+ Years</h4>
                    <p className="text-white/40 text-xs">Industry Experience</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Users className="text-gold-500 w-8 h-8" />
                  <div>
                    <h4 className="text-white font-bold text-sm">Global Network</h4>
                    <p className="text-white/40 text-xs">Bespoke Partnerships</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
