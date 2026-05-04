import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin, Instagram, Linkedin, Twitter, MessageSquare } from 'lucide-react';
import { APP_CONFIG, PRODUCT_CATEGORIES } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#030712] px-12 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Logistics</span>
            <span className="text-xs text-slate-300">Multimodal Transit Solutions</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Compliance</span>
            <span className="text-xs text-slate-300">ISO 9001 & FSSAI Certified</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Network</span>
            <span className="text-xs text-slate-300">5000+ Registered Farmers</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Global Trading Hours: Active</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-white/10"></div>
          <div className="flex gap-6">
            <span className="text-[10px] text-slate-500 font-mono">NY: 09:42</span>
            <span className="text-[10px] text-slate-500 font-mono">LDN: 14:42</span>
            <span className="text-[10px] text-slate-500 font-mono">DXB: 17:42</span>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between">
        <p className="text-white/40 text-[9px] uppercase tracking-widest">
          © {currentYear} {APP_CONFIG.name}. Sourced with Precision.
        </p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <Link to="#" className="text-white/40 text-[9px] uppercase tracking-widest hover:text-gold-500 transition-colors">Privacy</Link>
          <Link to="#" className="text-white/40 text-[9px] uppercase tracking-widest hover:text-gold-500 transition-colors">Terms</Link>
          <Link to="#" className="text-white/40 text-[9px] uppercase tracking-widest hover:text-gold-500 transition-colors">Legal</Link>
        </div>
      </div>
    </footer>
  );
}
