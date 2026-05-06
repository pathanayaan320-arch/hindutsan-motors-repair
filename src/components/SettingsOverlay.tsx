import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sliders, Zap, Monitor, Palette } from 'lucide-react';
import { Settings } from '../constants';

interface SettingsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdate: (settings: Partial<Settings>) => void;
}

export default function SettingsOverlay({ isOpen, onClose, settings, onUpdate }: SettingsOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-end p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md h-full glass-card p-10 flex flex-col border-l border-white/10"
          >
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-3">
                <Sliders className="text-brand" size={20} />
                <h3 className="text-xl font-black italic tracking-tighter">RENDER SETTINGS</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-10 flex-1">
              <SettingSection 
                title="Animation Intensity" 
                icon={<Zap size={16} />}
                options={['low', 'medium', 'high']}
                current={settings.intensity}
                onSelect={(v) => onUpdate({ intensity: v as any })}
              />

              <SettingSection 
                title="Color Interface" 
                icon={<Palette size={16} />}
                options={['dark', 'light', 'red']}
                current={settings.theme}
                onSelect={(v) => onUpdate({ theme: v as any })}
              />

              <SettingSection 
                title="Cinematic Mode" 
                icon={<Monitor size={16} />}
                options={['standard', 'cinematic']}
                current={settings.viewMode}
                onSelect={(v) => onUpdate({ viewMode: v as any })}
              />
            </div>

            <div className="pt-8 border-t border-white/10">
              <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-mono leading-relaxed">
                Render quality adjusts dynamically based on your selection. Note: Cinematic mode increases GPU utilization for depth rendering.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function SettingSection({ title, icon, options, current, onSelect }: { title: string, icon: React.ReactNode, options: string[], current: string, onSelect: (v: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-white/40 mb-1">
        {icon}
        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em]">{title}</h4>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`py-3 px-1 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
              current === option 
                ? 'bg-brand border-brand text-white' 
                : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
