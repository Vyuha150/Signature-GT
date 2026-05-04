import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ShieldCheck, Box, Globe, Scale, MessageSquare } from 'lucide-react';
import { PRODUCT_DETAILS, APP_CONFIG } from '../constants';
import WatermarkedImage from '../components/WatermarkedImage';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = slug ? PRODUCT_DETAILS[slug] : null;

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-3xl mb-8">Product Not Found</h1>
        <Link to="/products" className="text-gold-500">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-white/40 hover:text-gold-500 text-[10px] uppercase tracking-[0.3em] mb-12 group transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10 bg-white/5">
              <WatermarkedImage 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-sm overflow-hidden opacity-40 hover:opacity-100 transition-opacity cursor-pointer border border-white/5">
                  <WatermarkedImage src={product.image} alt={`${product.name} alternate view ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-gold-500 text-[10px] uppercase tracking-[0.4em] mb-4 block">{product.category}</span>
            <h1 className="text-4xl md:text-6xl font-display mb-8 uppercase tracking-tight">{product.name}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 border-y border-white/5 py-12">
              <div className="flex items-start space-x-4">
                <Globe className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Origin</h4>
                  <p className="text-white font-medium">{product.origin}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Box className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Packaging</h4>
                  <p className="text-white font-medium">{product.packaging}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Scale className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-white/40 text-[10px] uppercase tracking-widest mb-1">MOQ</h4>
                  <p className="text-white font-medium">{product.moq}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <ShieldCheck className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Quality</h4>
                  <p className="text-white font-medium">Export Grade "A+"</p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h4 className="text-white font-display text-sm uppercase tracking-widest mb-6">Technical Specifications</h4>
              <ul className="space-y-4">
                {product.specs.map((spec: string, i: number) => (
                  <li key={i} className="flex items-center text-white/70 font-serif">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-4" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/request-quote" 
                className="flex-1 px-8 py-5 gold-gradient text-navy-950 font-bold uppercase text-[10px] tracking-widest text-center rounded-sm"
              >
                Inquiry This Product
              </Link>
              <a 
                href={APP_CONFIG.contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-5 border border-white/10 hover:border-gold-500 text-white font-bold uppercase text-[10px] tracking-widest flex items-center justify-center rounded-sm transition-all"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                WhatsApp Expert
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
