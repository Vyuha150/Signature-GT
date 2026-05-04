import { motion } from 'motion/react';
import { Send, FileText, Globe, Package, ShoppingBag } from 'lucide-react';
import { FormEvent } from 'react';
import { PRODUCT_DETAILS } from '../constants';

export default function RequestQuote() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Quote request received. Our trade desk will analyze your requirements and reach out within 24 hours.');
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">B2B Trade Desk</span>
            <h1 className="text-5xl md:text-7xl font-display mb-8">Secure a <span className="serif italic">Quote.</span></h1>
            <p className="text-white/50 text-xl font-serif mb-12">
              For bulk institutional requirements, please provide your exact specifications. Our trade analysts will ensure high-grade procurement and optimized freight routing for your destination.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: Package, title: "Custom Volume", text: "From container loads to vessel charters." },
                { icon: Globe, title: "Global Reach", text: "FOB, CIF, and DDP solutions for 35+ countries." },
                { icon: FileText, title: "Certificates", text: "SGS, Bureau Veritas, and Phyto-Sanitary compliance." }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0">
                    <item.icon className="text-gold-500 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-display text-sm uppercase tracking-widest">{item.title}</h4>
                    <p className="text-white/40 text-xs">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-8 md:p-12 rounded-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-2 h-full bg-gold-500 transition-all duration-700 group-hover:w-4" />
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Full Name</label>
                  <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-sm px-6 py-4 text-white focus:border-gold-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Company Entity</label>
                  <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-sm px-6 py-4 text-white focus:border-gold-500 outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Interested Product</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-sm px-6 py-4 text-white focus:border-gold-500 outline-none appearance-none cursor-pointer">
                  <option value="">Select a Product</option>
                  {Object.values(PRODUCT_DETAILS).map((p: any) => (
                    <option key={p.name} value={p.name}>{p.name}</option>
                  ))}
                  <option value="other">Other Agriculture Commodity</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Quantity (Metric Tons)</label>
                  <input required type="number" min="1" className="w-full bg-black/40 border border-white/10 rounded-sm px-6 py-4 text-white focus:border-gold-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Destination Port</label>
                  <input required type="text" placeholder="e.g., Rotterdam, Jebel Ali" className="w-full bg-black/40 border border-white/10 rounded-sm px-6 py-4 text-white focus:border-gold-500 outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Inquiry Specifications</label>
                <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-sm px-6 py-4 text-white focus:border-gold-500 outline-none resize-none" placeholder="Provide specific grade, moisture or packaging requirements" />
              </div>
              <button 
                type="submit"
                className="w-full py-5 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-navy-950 transition-all font-bold uppercase text-[10px] tracking-widest rounded-sm flex items-center justify-center"
              >
                Send Official Inquiry
                <Send className="ml-2 w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
