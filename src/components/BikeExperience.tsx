import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import Image from './Image';

gsap.registerPlugin(ScrollTrigger);

const POINTS = [
  { 
    id: 'engine', 
    title: 'Precision Block', 
    description: 'V-Twin calibration and heat displacement audits.',
    top: '55%', left: '42%',
    pulse: true 
  },
  { 
    id: 'brakes', 
    title: 'Dual-Channel ABS', 
    description: 'Brembo re-pairing and hydraulic pressure testing.',
    top: '72%', left: '20%',
    pulse: false 
  },
  { 
    id: 'suspension', 
    title: 'Inverted Forks', 
    description: 'Nitrogen-charged damping for aggressive cornering.',
    top: '38%', left: '30%',
    pulse: true 
  },
  { 
    id: 'tuning', 
    title: 'Performance Chain', 
    description: 'O-ring longevity and precision tension alignment.',
    top: '70%', left: '72%',
    pulse: false 
  }
];

export default function BikeExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bikeWrapperRef = useRef<HTMLDivElement>(null);
  const bikeImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!containerRef.current || !bikeWrapperRef.current || !bikeImgRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
        }
      });

      // Part 1: Initial Reveal
      tl.fromTo(bikeImgRef.current, 
        { scale: 0.8, opacity: 0 },
        { scale: 1.2, opacity: 1, duration: 1 }
      );

      // Part 2: Zoom into Engine
      tl.to(bikeWrapperRef.current, {
        x: '-20%',
        y: '-10%',
        scale: 2,
        duration: 1.5,
      }, 'zoom-engine');

      tl.fromTo('.point-engine', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5 }, '<0.5');

      // Part 3: Pan to Brakes
      tl.to(bikeWrapperRef.current, {
        x: '30%',
        y: '-30%',
        scale: 2,
        duration: 1.5,
      }, 'zoom-brakes');
      tl.fromTo('.point-brakes', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5 }, '<0.5');

      // Part 4: Pull back slightly for full view
      tl.to(bikeWrapperRef.current, {
        x: '0%',
        y: '0%',
        scale: 1,
        duration: 1.5,
      });
      tl.to('.point', { opacity: 1, stagger: 0.2, scale: 1 });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen bg-black overflow-hidden select-none">
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-32 z-10 pointer-events-none">
        <h2 className="text-brand font-bold uppercase tracking-[1em] text-xs mb-8">Dissected Performance</h2>
        <h3 className="text-4xl md:text-6xl font-black italic text-center">ANATOMY OF<br/><span className="text-white/20">SPEED & PRECISION</span></h3>
      </div>

      <div ref={bikeWrapperRef} className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out">
        <div className="relative w-full max-w-5xl aspect-video px-10">
          <Image 
            ref={bikeImgRef}
            src="https://images.unsplash.com/photo-1558981359-219d6364c9c8?q=80&w=2000&auto=format&fit=crop" 
            alt="Motorcycle Side View"
            containerClassName="w-full h-full"
            className="w-full h-full object-contain filter drop-shadow-[0_0_50px_rgba(255,26,26,0.5)]"
          />

          {/* Interaction Hotspots */}
          {POINTS.map((point) => (
            <div 
              key={point.id}
              className={`absolute point point-${point.id} group opacity-0 scale-0`}
              style={{ top: point.top, left: point.left }}
            >
              <div className="relative">
                {/* Outer Ring Animation */}
                <div className={`absolute -inset-4 rounded-full border border-brand/50 ${point.pulse ? 'animate-ping' : ''}`} />
                <div className="w-4 h-4 bg-brand rounded-full border-2 border-white shadow-[0_0_20px_rgba(255,26,26,1)] flex items-center justify-center cursor-help">
                  <div className="w-1 h-1 bg-black rounded-full" />
                </div>

                {/* Tooltip */}
                <div className="absolute top-1/2 left-8 -translate-y-1/2 w-64 p-5 glass-card pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 transition-transform">
                   <h4 className="text-brand text-[10px] font-bold uppercase tracking-widest mb-1">{point.title}</h4>
                   <p className="text-white/60 text-[11px] leading-relaxed italic">{point.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-screen bg-brand/5 radial-gradient blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,26,26,0.05),transparent)] pointer-events-none" />
    </section>
  );
}
