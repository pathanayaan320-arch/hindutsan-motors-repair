import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar({ onOpenSettings }: { onOpenSettings: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const navbarBg = useTransform(scrollY, [0, 100], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']);
  const navbarBlur = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(16px)']);

  return (
    <motion.nav 
      style={{ backgroundColor: navbarBg, backdropFilter: navbarBlur }}
      className="fixed top-0 left-0 w-full z-50 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-white font-display font-black text-xl italic tracking-tighter">
            Hindustan<span className="text-brand">Repair</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Experience', 'Services', 'Tuning', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-white/60 hover:text-white text-xs font-medium uppercase tracking-[0.2em] transition-colors"
            >
              {item}
            </a>
          ))}
          
          <button 
            onClick={onOpenSettings}
            className="p-2 text-white/40 hover:text-white transition-colors"
          >
            <SettingsIcon size={18} />
          </button>

          <a 
            href="tel:+919598027482"
            className="flex items-center gap-2 bg-brand px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all transform hover:scale-105"
          >
            <Phone size={14} />
            Call Now
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
              {['Experience', 'Services', 'Tuning', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 text-lg font-medium"
                >
                  {item}
                </a>
              ))}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <a href="tel:+919598027482" className="flex-1 bg-brand p-4 rounded-xl text-center font-bold">Call Now</a>
                <button 
                  onClick={onOpenSettings}
                  className="p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <SettingsIcon size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
