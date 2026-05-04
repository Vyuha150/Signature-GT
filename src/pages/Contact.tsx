import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, Clock, Globe } from 'lucide-react';
import { FormEvent } from 'react';
import { APP_CONFIG } from '../constants';

export default function Contact() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out. We will connect with you via your provided contact information.');
  };

  return (
    <div className="pt-32 pb-24">
      <header className="px-6 md:px-12 text-center mb-20">
        <div className="max-w-4xl mx-auto">
          <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">Connect Globally</span>
          <h1 className="text-5xl md:text-8xl font-display mb-8">Our <span className="serif italic">Desks.</span></h1>
          <p className="text-white/50 text-xl font-serif">Reach our trade representatives at any of our global hubs.</p>
        </div>
      </header>

      <section className="px-6 md:px-12 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Mail, label: "Digital Inquiry", value: APP_CONFIG.contact.email },
            { icon: Phone, label: "Hotline", value: APP_CONFIG.contact.phone },
            { icon: MessageSquare, label: "WhatsApp Desk", value: "Real-time Support" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 bg-white/5 border border-white/5 rounded-sm text-center"
            >
              <item.icon className="w-8 h-8 text-gold-500 mx-auto mb-6" />
              <h4 className="text-white/40 text-[10px] uppercase tracking-widest mb-2">{item.label}</h4>
              <p className="text-lg font-display uppercase tracking-wider">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-1 gap-y-12 bg-white/5 border border-white/5 overflow-hidden rounded-sm">
          {/* Contact Form */}
          <div className="p-8 md:p-16 border-r border-white/5">
            <h3 className="text-2xl font-display uppercase tracking-widest mb-10">Send a Brief Message</h3>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Your Name</label>
                <input required type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-gold-500 outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Email Address</label>
                <input required type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-gold-500 outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Message</label>
                <textarea required rows={4} className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:border-gold-500 outline-none transition-colors resize-none" />
              </div>
              <button 
                type="submit"
                className="gold-gradient px-12 py-5 text-navy-950 font-bold uppercase text-[10px] tracking-widest rounded-full"
              >
                Dispatch Message
              </button>
            </form>
          </div>

          {/* Regional Office Info */}
          <div className="p-8 md:p-16 flex flex-col justify-between">
            <div className="space-y-12">
              <div>
                <h4 className="text-gold-500 text-[10px] uppercase tracking-widest mb-6 border-b border-gold-500/20 pb-4">Global Trade Center</h4>
                <div className="flex items-start space-x-6">
                  <MapPin className="w-6 h-6 text-gold-500 shrink-0" />
                  <p className="text-white/60 font-serif text-lg leading-relaxed">{APP_CONFIG.contact.address}</p>
                </div>
              </div>
              <div>
                <h4 className="text-gold-500 text-[10px] uppercase tracking-widest mb-6 border-b border-gold-500/20 pb-4">Operational Hours</h4>
                <div className="flex items-start space-x-6">
                  <Clock className="w-6 h-6 text-gold-500 shrink-0" />
                  <div className="text-white/60 font-serif">
                    <p>Mon - Fri: 09:00 - 18:00 (GMT+4)</p>
                    <p>Sat: 10:00 - 14:00 (GMT+4)</p>
                    <p>Sun: Operational for Urgent Shipments Only</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Visual */}
            <div className="mt-12 w-full h-48 bg-navy-950/50 border border-white/5 rounded-lg flex items-center justify-center group overflow-hidden relative">
              <Globe className="w-32 h-32 text-white/10 absolute -right-8 -bottom-8 group-hover:scale-125 transition-transform duration-1000" />
              <div className="relative z-10 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold-500">View Global Offices</p>
                <button className="text-[8px] uppercase tracking-widest text-white/20 mt-2 hover:text-white transition-colors">Open Interactive Atlas</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating */}
      <a 
        href={APP_CONFIG.contact.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-12 right-12 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform z-50 group"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute right-20 px-4 py-2 bg-navy-950 border border-white/10 rounded-lg text-[10px] uppercase font-bold tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Contact on WhatsApp</span>
      </a>
    </div>
  );
}
