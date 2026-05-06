import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="lg:col-span-1">
            <div className="text-white font-display font-black text-3xl italic tracking-tighter mb-6">
              Hindustan<span className="text-brand">Repair</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              The pinnacle of motorcycle engineering in Bhira Kheri. Founded by Irfan, dedicated to the machines that define speed.
            </p>
            <div className="flex items-center gap-4">
              <SocialLink icon={<Instagram size={18} />} />
              <SocialLink icon={<Facebook size={18} />} />
              <SocialLink icon={<Twitter size={18} />} />
              <SocialLink icon={<Youtube size={18} />} />
            </div>
          </div>

          <div>
             <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-white/10 pb-4 inline-block">Divisions</h4>
             <ul className="space-y-4">
               {['Engine Lab', 'Suspension Bay', 'Aesthetic Studio', 'Diagnostics'].map(item => (
                 <li key={item}>
                   <a href="#" className="text-white/40 hover:text-brand text-sm transition-colors flex items-center gap-2 group">
                      <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                      {item}
                   </a>
                 </li>
               ))}
             </ul>
          </div>

          <div>
             <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-white/10 pb-4 inline-block">Signature</h4>
             <ul className="space-y-4">
               {['Appointments', 'Owner: Irfan', 'The Process', 'Safety Standards'].map(item => (
                 <li key={item}>
                   <a href="#" className="text-white/40 hover:text-brand text-sm transition-colors flex items-center gap-2 group">
                      <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                      {item}
                   </a>
                 </li>
               ))}
             </ul>
          </div>

          <div className="lg:col-span-1">
             <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-white/10 pb-4 inline-block">Newsfeed</h4>
             <p className="text-white/40 text-xs mb-6 italic">Stay updated with our latest track-builds and restoration stories.</p>
             <div className="relative">
               <input 
                 type="email" 
                 placeholder="Email Address" 
                 className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-xs focus:outline-none focus:border-brand"
               />
               <button className="absolute right-1 top-1 bottom-1 px-5 bg-brand rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">Join</button>
             </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5 text-[10px] text-white/20 uppercase tracking-[0.3em] font-mono">
           <p>© 2026 Hindustan Motorcycle Repair. Handcrafted in India.</p>
           <div className="flex items-center gap-8">
             <a href="#" className="hover:text-white transition-colors">Privacy Tier</a>
             <a href="#" className="hover:text-white transition-colors">Term Protocols</a>
             <a href="#" className="hover:text-white transition-colors">Sign-off Logs</a>
           </div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:bg-brand hover:border-brand hover:text-white transition-all transform hover:scale-110">
      {icon}
    </a>
  );
}
