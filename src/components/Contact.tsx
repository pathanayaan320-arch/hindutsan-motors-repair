import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Globe, ArrowRight } from 'lucide-react';
import BookingSystem from './BookingSystem';
import Image from './Image';

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20 lg:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-brand font-bold uppercase tracking-[0.5em] text-xs mb-4 glow-text">Connect</h2>
              <h3 className="text-5xl md:text-7xl font-black italic text-white mb-8">SECURE YOUR<br/><span className="text-white/40">CALIBRATION</span></h3>
              <p className="text-white/60 text-lg font-light leading-relaxed max-w-md italic">
                Exclusive precision repair and performance tuning by appointment only. Irfan and the Hindustan team ensure every machine leaves as a masterpiece.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <InfoItem icon={<Phone size={20} />} label="Priority Line" value="+91 95980 27482" link="tel:+919598027482" />
              <InfoItem icon={<MessageSquare size={20} />} label="WhatsApp Concierge" value="Chat with Irfan" link="https://wa.me/919598027482" />
              <InfoItem icon={<Clock size={20} />} label="Operating Hours" value="09:00 - 20:00 (Mon-Sat)" />
              <InfoItem icon={<MapPin size={20} />} label="Headquarters" value="Bhira Kheri, Uttar Pradesh, India" />
            </div>

            <a 
              href="https://maps.app.goo.gl/aWdg62nYmJua7dRt9"
              target="_blank"
              className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:border-brand/40 transition-all block"
            >
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-brand/10 border border-brand/20 rounded-xl text-brand">
                    <Globe size={24} />
                 </div>
                 <div>
                   <h4 className="text-sm font-bold uppercase tracking-widest">Get Directions</h4>
                   <p className="text-xs text-white/40">Direct route via Google Maps</p>
                 </div>
              </div>
              <ArrowRight size={20} className="text-brand group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          {/* Right: Feature Image/Video decorative */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-20 bg-brand/10 blur-[150px] rounded-full animate-pulse" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-square">
               <Image 
                 src="https://images.unsplash.com/photo-1599819177371-04fa96aa500b?auto=format&fit=crop&q=80&w=1200" 
                 alt="Irfan Working" 
                 containerClassName="w-full h-full"
                 className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
               <div className="absolute bottom-8 left-8">
                 <span className="text-brand font-black italic text-4xl block">IRFAN</span>
                 <span className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold">Master Technician</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Integration */}
      <div id="booking" className="relative z-10 pt-10">
        <div className="text-center mb-16">
           <h4 className="text-white/20 uppercase tracking-[0.8em] text-[10px] font-bold mb-4">Precision Scheduler</h4>
           <h2 className="text-4xl md:text-5xl font-black italic">BOOK WORKSHOP SESSION</h2>
        </div>
        <BookingSystem />
      </div>

    </section>
  );
}

function InfoItem({ icon, label, value, link }: { icon: React.ReactNode, label: string, value: string, link?: string }) {
  const Content = (
    <>
      <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-brand flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-white/30 mb-0.5">{label}</p>
        <p className="text-sm font-medium tracking-tight text-white/80">{value}</p>
      </div>
    </>
  );

  if (link) {
    return <a href={link} target="_blank" className="flex items-center gap-4 hover:translate-x-1 transition-transform">{Content}</a>;
  }

  return <div className="flex items-center gap-4">{Content}</div>;
}
