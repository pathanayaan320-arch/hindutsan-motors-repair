import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, Service } from '../constants';
import { ArrowUpRight, X, ChevronRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import Image from './Image';

const MotionImage = motion(Image);

export default function Services() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedService = SERVICES.find(s => s.id === selectedId);

  return (
    <section id="services" className="relative py-32 px-6 bg-black z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-sm text-brand font-bold uppercase tracking-[0.5em] mb-4">Craftsmanship</h2>
          <h3 className="text-5xl md:text-7xl font-black italic">OUR ELITE<br/><span className="text-white/40">MASTER SERVICES</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={idx}
              onClick={() => setSelectedId(service.id)}
            />
          ))}
        </div>
      </div>

      {/* Expanded Dialog */}
      <AnimatePresence>
        {selectedId && selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-3xl">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-black/50 backdrop-blur-md rounded-full text-white/60 hover:text-white hover:rotate-90 transition-all"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <Image 
                  src={selectedService.image} 
                  alt={selectedService.title} 
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 md:p-12 flex-1 overflow-y-auto">
                <div className="mb-8">
                  <h4 className="text-brand text-xs font-bold uppercase tracking-widest mb-4">Precision Grade</h4>
                  <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">{selectedService.title}</h2>
                  <p className="text-white/60 text-lg leading-relaxed">{selectedService.description}</p>
                </div>

                <div className="space-y-4 mb-10">
                  <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 border-b border-white/10 pb-2">Technical Core</h5>
                  {selectedService.details.map((detail, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/80">
                      <div className="w-1.5 h-1.5 bg-brand rounded-full glow-border" />
                      <span className="text-sm font-medium">{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-brand italic tracking-tighter">{selectedService.price.split(' ')[2]}</span>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 italic">{selectedService.price.split(' ')[0]}</span>
                  </div>
                  <a 
                    href="#booking"
                    onClick={() => setSelectedId(null)}
                    className="w-full bg-white text-black py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand hover:text-white transition-all group"
                  >
                    Secure This Tier
                    <ArrowUpRight size={18} className="rotate-0 group-hover:rotate-45 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ServiceCard({ service, index, onClick }: { service: Service, index: number, onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={cn(
        "group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer",
        "border border-white/5 bg-white/5",
        "transform transition-all duration-700 hover:scale-[1.02]"
      )}
    >
      {/* Background Image with Ken Burns effect on hover */}
      <div className="absolute inset-0 overflow-hidden">
        <MotionImage 
          src={service.image} 
          alt={service.title}
          containerClassName="w-full h-full"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 4 }}
          className="w-full h-full object-cover opacity-60 grayscale-[0.5] group-hover:grayscale-0 group-hover:opacity-80" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="transform transition-all duration-500 group-hover:translate-y-[-20px]">
          <h4 className="text-brand font-mono text-[10px] font-bold uppercase tracking-[0.4em] mb-3">Service {String(index + 1).padStart(2, '0')}</h4>
          <h3 className="text-2xl font-black mb-4 leading-tight">{service.title}</h3>
          
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
            className="overflow-hidden"
          >
            <p className="text-white/60 text-sm mb-6 leading-relaxed line-clamp-2">
              {service.description}
            </p>
          </motion.div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10 group-hover:border-brand/40 transition-colors">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Professional Tier</span>
            <div className="p-2 bg-brand/10 border border-brand/20 rounded-full text-brand group-hover:bg-brand group-hover:text-white transition-all">
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
