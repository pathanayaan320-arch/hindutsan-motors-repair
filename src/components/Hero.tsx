import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import Image from './Image';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (!heroRef.current || !videoContainerRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Zoom & Fade
      gsap.to(videoContainerRef.current, {
        scale: 1.2,
        opacity: 0.5,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(textRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div ref={videoContainerRef} className="absolute inset-0 z-0">
        {!videoError ? (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
            poster="https://png.pngtree.com/thumb_back/fh260/background/20240725/pngtree-working-tools-in-the-garage-details-of-the-metal-workshop-image_15918299.jpg"
            crossOrigin="anonymous"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-mechanic-repairing-a-motorcycle-3376-large.mp4" type="video/mp4" />
          </video>
        ) : (
          <Image 
            src="https://png.pngtree.com/thumb_back/fh260/background/20240725/pngtree-working-tools-in-the-garage-details-of-the-metal-workshop-image_15918299.jpg" 
            alt="Workshop Background" 
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black" />
        <div className="absolute inset-0 bg-black/40 mix-blend-overlay" />
      </div>

      {/* Hero Content */}
      <div ref={textRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-brand/30 bg-brand/5 text-brand text-[10px] font-bold uppercase tracking-[0.4em] mb-4 glow-border">
            The Gold Standard
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-6 leading-[0.9] glow-text">
            PREMIUM MOTORCYCLE<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-white to-white">REPAIR EXPERIENCE</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto uppercase">
            <span className="text-brand">Precision</span> • Performance • Perfection
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-medium">Scroll to Dive</span>
        <ChevronDown size={14} className="text-brand" />
      </motion.div>

      {/* Layered Depth Background Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-2/3 -left-20 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
