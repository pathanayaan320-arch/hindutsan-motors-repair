import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6"
    >
      <div className="relative w-full max-w-md">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 text-center"
        >
          <h2 className="text-brand font-display text-2xl font-bold tracking-[0.2em] uppercase mb-2">Hindustan</h2>
          <p className="text-white/40 text-xs tracking-[0.5em] uppercase">Motorcycle Repair</p>
        </motion.div>

        <div className="h-[2px] w-full bg-white/10 overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-brand"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', damping: 20 }}
          />
        </div>
        
        <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-white/30 uppercase tracking-widest">
          <span>Initializing Systems</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-10 text-[8px] text-white/10 uppercase tracking-[0.3em] font-mono max-w-[200px]">
        Precision Engineering • Irfan Signature Series • +91 95980 27482
      </div>
    </motion.div>
  );
}
