import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, ChevronRight } from 'lucide-react';
import { APP_CONFIG } from '../constants';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Services', path: '/services' },
  { name: 'Farmer Network', path: '/farmer-network' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-12 py-8',
        isScrolled ? 'py-4 glass border-b border-white/5' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gold-500 rounded-sm flex items-center justify-center font-bold text-black border border-gold-500 transition-all group-hover:bg-transparent group-hover:text-gold-500">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-display font-semibold text-xl tracking-tighter uppercase text-white">
              SIGNATURE <span className="text-gold-500">GT</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'transition-colors hover:text-gold-500',
                location.pathname === link.path ? 'text-gold-500' : 'text-slate-400'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/request-quote"
            className="px-6 py-2 border border-gold-500/40 text-gold-500 text-[10px] uppercase tracking-widest font-bold hover:bg-gold-500 hover:text-black transition-all"
          >
            Client Portal
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[72px] bg-navy-950 z-40 p-8 flex flex-col space-y-6 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-2xl font-display flex items-center justify-between',
                  location.pathname === link.path ? 'text-gold-500' : 'text-white'
                )}
              >
                {link.name}
                <ChevronRight className="w-5 h-5 text-gold-500" />
              </Link>
            ))}
            <Link
              to="/request-quote"
              className="mt-8 w-full py-4 gold-gradient text-navy-950 font-bold uppercase text-center rounded-lg tracking-widest"
            >
              Request Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
