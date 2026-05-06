/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import BikeExperience from './components/BikeExperience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SettingsOverlay from './components/SettingsOverlay';
import { Settings, SERVICES } from './constants';
import { MessageSquare, Phone } from 'lucide-react';
import { preloadImages } from './lib/utils';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    theme: 'dark',
    intensity: 'medium',
    viewMode: 'standard'
  });

  const updateSettings = (partial: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  };

  useEffect(() => {
    // Preload critical images
    const imageUrls = [
      ...SERVICES.map(s => s.image),
      'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=2000'
    ];
    preloadImages(imageUrls);
  }, []);

  useEffect(() => {
    // Handle theme variations
    const body = document.body;
    if (settings.theme === 'red') {
      body.style.setProperty('--color-brand', '#ff3333');
      body.style.setProperty('--color-brand-muted', '#cc0000');
    } else if (settings.theme === 'light') {
      // Minimal light theme tweak if needed, but the prompt asks for dark luxury
      // We'll keep it dark-focused as it's the premium aesthetic
    }
  }, [settings.theme]);

  return (
    <div className={`app-container ${settings.viewMode === 'cinematic' ? 'cinematic-mode' : ''}`}>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />
          
          <Hero />
          
          <div id="experience" className="relative">
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent z-10" />
            <BikeExperience />
          </div>

          <Services />
          <Contact />
          <Footer />

          {/* Floating Actions */}
          <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
            <motion.a
              href="https://wa.me/919598027482"
              target="_blank"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-500/20 hover:bg-green-400 transition-colors"
            >
              <MessageSquare size={24} fill="currentColor" />
            </motion.a>
            <motion.a
              href="tel:+919598027482"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-brand rounded-full flex items-center justify-center text-white shadow-2xl shadow-brand/20 hover:bg-red-500 transition-colors md:hidden"
            >
              <Phone size={24} />
            </motion.a>
          </div>

          <SettingsOverlay 
            isOpen={isSettingsOpen} 
            onClose={() => setIsSettingsOpen(false)} 
            settings={settings}
            onUpdate={updateSettings}
          />

          {/* Cinematic Overlay FX */}
          {settings.viewMode === 'cinematic' && (
            <div className="fixed inset-0 pointer-events-none z-[80]">
              <div className="absolute inset-x-0 top-0 h-20 bg-black" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-black" />
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
            </div>
          )}
        </motion.main>
      )}
    </div>
  );
}
