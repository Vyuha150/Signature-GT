import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';
import { Upload, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import WatermarkedImage from '../components/WatermarkedImage';

export default function RegisterFarmer() {
  const [step, setStep] = useState(1);
  const [_formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    crops: '',
    landSize: '',
    document: null as File | null
  });

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else {
      // Mock Submission
      alert('Registration initiated. Our representative will contact you shortly.');
    }
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Background with Watermark */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-navy-950/90 z-10" />
        <WatermarkedImage 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000" 
          alt="Agriculture Field"
          className="w-full h-full"
          containerClassName="h-full w-full"
        />
      </div>
      
      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-4 block">Official Gateway</span>
          <h1 className="text-4xl md:text-6xl font-display mb-4">Farmer <span className="serif italic">Registration</span></h1>
          <p className="text-white/40 text-sm">Join the Signature GT Global Supply Chain</p>
        </div>

        <div className="glass p-8 md:p-12 rounded-2xl border border-white/5 relative">
          {/* Progress Bar */}
          <div className="flex items-center justify-between mb-12">
            {[1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-sm border-2 transition-all duration-500 ${step >= i ? 'bg-gold-500 border-gold-500 text-navy-950' : 'border-white/20 text-white/20'}`}>
                  {step > i ? <CheckCircle2 className="w-6 h-6" /> : i}
                </div>
                <span className={`text-[8px] uppercase tracking-widest mt-2 ${step >= i ? 'text-gold-500' : 'text-white/20'}`}>
                  {i === 1 ? 'Primary Info' : 'Agricultural Profile'}
                </span>
              </div>
            ))}
            <div className="absolute top-[68px] left-[25%] right-[25%] h-px bg-white/10 -z-10" />
          </div>

          <form onSubmit={handleNext}>
            {step === 1 ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your full legal name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Village / Location</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Provide detailed location"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Primary Crops</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Rice, Chilies, Aloe Vera, etc."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Estimated Land Size (Acres)</label>
                  <input 
                    type="number" 
                    required
                    placeholder="5.5"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">Land Records (Optional)</label>
                  <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:border-gold-500/50 transition-colors cursor-pointer group">
                    <Upload className="w-8 h-8 text-white/20 mx-auto mb-4 group-hover:text-gold-500 transition-colors" />
                    <p className="text-xs text-white/40">Drag & Drop or click to upload PDF/JPG</p>
                  </div>
                </div>
                <div className="bg-gold-500/10 border border-gold-500/20 p-4 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="text-gold-500 w-5 h-5 shrink-0" />
                  <p className="text-[10px] text-gold-500/80 leading-relaxed">
                    By submitting, you agree to our initial quality audit protocols and privacy policy regarding your agricultural data.
                  </p>
                </div>
              </motion.div>
            )}

            <button 
              type="submit"
              className="w-full mt-12 py-5 gold-gradient text-navy-950 font-bold uppercase text-[10px] tracking-widest rounded-lg flex items-center justify-center group"
            >
              {step === 1 ? 'Save & Continue' : 'Submit Final Application'}
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            {step === 2 && (
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="w-full mt-4 py-2 text-white/40 hover:text-white uppercase text-[8px] tracking-[0.3em]"
              >
                Go Back to Step 1
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
