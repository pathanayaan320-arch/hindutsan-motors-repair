import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  ShieldAlert, 
  Link as LinkIcon, 
  Droplets, 
  Zap, 
  Wrench, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Calendar, 
  Clock, 
  Bike, 
  MapPin, 
  User, 
  Phone as PhoneIcon,
  MessageSquare
} from 'lucide-react';
import { PROBLEMS, Problem, BookingState } from '../constants';
import { cn } from '../lib/utils';

const iconMap: Record<string, React.ReactNode> = {
  Settings: <Settings size={20} />,
  ShieldAlert: <ShieldAlert size={20} />,
  Link: <LinkIcon size={20} />,
  Droplets: <Droplets size={20} />,
  Zap: <Zap size={20} />,
  Wrench: <Wrench size={20} />,
};

const STEPS = [
  'Specify Problems',
  'Bike Profile',
  'Visit Format',
  'Scheduling',
  'Verification'
];

export default function BookingSystem() {
  const [step, setStep] = useState(1);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [state, setState] = useState<BookingState>({
    problems: [],
    bikeModel: '',
    note: '',
    date: '',
    time: '',
    name: '',
    phone: '',
  });

  const toggleProblem = (id: string) => {
    setState(prev => ({
      ...prev,
      problems: prev.problems.includes(id) 
        ? prev.problems.filter(p => p !== id)
        : [...prev.problems, id]
    }));
  };

  const handleNext = () => setStep(s => Math.min(s + 1, 5));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const handleConfirm = () => {
    setIsConfirmed(true);
    const selectedProblemLabels = PROBLEMS
      .filter(p => state.problems.includes(p.id))
      .map(p => p.label)
      .join(', ');
    
    const message = `Hello Irfan, I booked a Workshop Service at Hindustan Motorcycle Repair.%0A%0A*Problems:* ${selectedProblemLabels}%0A*Bike:* ${state.bikeModel}%0A*Date:* ${state.date}%0A*Time:* ${state.time}%0A*Customer:* ${state.name} (${state.phone})`;
    
    setTimeout(() => {
      window.open(`https://wa.me/919598027482?text=${message}`, '_blank');
    }, 2000);
  };

  const isStepValid = () => {
    if (step === 1) return state.problems.length > 0;
    if (step === 2) return state.bikeModel.length > 0;
    if (step === 4) return state.date && state.time;
    if (step === 5) return state.name && state.phone;
    return true;
  };

  if (isConfirmed) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 text-center max-w-2xl mx-auto"
      >
        <div className="w-20 h-20 bg-brand rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(255,26,26,0.4)]">
          <Check size={40} className="text-white" />
        </div>
        <h2 className="text-3xl font-black italic mb-4">BOOKING CONFIRMED</h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          Your slot is secured. Please visit our workshop at <span className="text-white font-bold">{state.date}</span> at <span className="text-white font-bold">{state.time}</span>. 
          Redirecting to WhatsApp for final sync...
        </p>
        <div className="flex justify-center gap-4">
           <div className="flex flex-col items-center gap-1 opacity-40">
             <div className="w-1 h-1 bg-white rounded-full animate-bounce" />
             <div className="w-1 h-1 bg-white rounded-full animate-bounce delay-75" />
             <div className="w-1 h-1 bg-white rounded-full animate-bounce delay-150" />
           </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      {/* Progress Header */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] uppercase font-black tracking-[0.4em] text-brand">System Status: Calibration</span>
          <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40">Step {step} / 5</span>
        </div>
        <div className="h-[2px] w-full bg-white/5 relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-brand glow-border"
            initial={{ width: '0%' }}
            animate={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card p-8 md:p-12 min-h-[500px] flex flex-col"
        >
          {/* Step 1: Problems */}
          {step === 1 && (
            <div className="flex-1">
              <h3 className="text-2xl font-black italic mb-2">IDENTIFY CORE ISSUES</h3>
              <p className="text-white/40 text-sm mb-8">Select one or more problems for diagnostic targeting.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PROBLEMS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => toggleProblem(p.id)}
                    className={cn(
                      "p-6 rounded-2xl border transition-all text-left flex flex-col gap-4 group",
                      state.problems.includes(p.id)
                        ? "bg-brand/10 border-brand shadow-[0_0_20px_rgba(255,26,26,0.15)]"
                        : "bg-white/5 border-white/10 hover:border-white/20"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                      state.problems.includes(p.id) ? "bg-brand text-white" : "bg-white/10 text-white/40"
                    )}>
                      {iconMap[p.icon]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm mb-1">{p.label}</h4>
                      <p className="text-[10px] uppercase tracking-widest text-white/30">{p.priceHint}</p>
                    </div>
                  </button>
                ))}
              </div>

              {state.problems.length > 2 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-4 bg-brand/5 border border-brand/20 rounded-xl flex items-center gap-3"
                >
                  <Wrench size={16} className="text-brand" />
                  <span className="text-xs font-bold text-brand italic">RECOMMENDED: FULL PRECISION SERVICE TIER</span>
                </motion.div>
              )}
            </div>
          )}

          {/* Step 2: Bike Details */}
          {step === 2 && (
            <div className="flex-1">
              <h3 className="text-2xl font-black italic mb-2">MACHINE SPECIFICATION</h3>
              <p className="text-white/40 text-sm mb-8">Enter the model details for parts compatibility.</p>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                    <Bike size={14} /> Machine Model
                  </label>
                  <input 
                    type="text"
                    value={state.bikeModel}
                    onChange={(e) => setState(prev => ({ ...prev, bikeModel: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/50 transition-all font-medium"
                    placeholder="e.g. Royal Enfield Himalayan / KTM 390"
                  />
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                    Detailed Notes (Optional)
                  </label>
                  <textarea 
                    value={state.note}
                    onChange={(e) => setState(prev => ({ ...prev, note: e.target.value }))}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 focus:outline-none focus:border-brand"
                    placeholder="Brief description of the symptoms..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Visit Format */}
          {step === 3 && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
              <div className="w-24 h-24 bg-brand/10 border border-brand/20 rounded-full flex items-center justify-center text-brand mb-8 glow-border">
                <MapPin size={40} />
              </div>
              <h3 className="text-3xl font-black italic mb-4 uppercase">Workshop Visit Only</h3>
              <p className="text-white/40 text-lg max-w-md leading-relaxed">
                Precision require infrastructure. All service is conducted at our <span className="text-brand font-bold uppercase italic">Bhira Kheri HQ</span> to ensure quality control.
              </p>
              <div className="mt-8 px-6 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/60">
                Premium Workshop Access
              </div>
            </div>
          )}

          {/* Step 4: Date & Time */}
          {step === 4 && (
            <div className="flex-1">
              <h3 className="text-2xl font-black italic mb-2">TEMPORAL SYNC</h3>
              <p className="text-white/40 text-sm mb-8">Select your preferred window for workshop arrival.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                    <Calendar size={14} /> Arrival Date
                  </label>
                  <input 
                    type="date"
                    value={state.date}
                    onChange={(e) => setState(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 focus:outline-none focus:border-brand text-white color-scheme-dark"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="space-y-6">
                   <label className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                    <Clock size={14} /> Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setState(prev => ({ ...prev, time: t }))}
                        className={cn(
                          "py-4 rounded-xl text-xs font-bold uppercase transition-all border",
                          state.time === t 
                            ? "bg-brand border-brand text-white" 
                            : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Verification */}
          {step === 5 && (
            <div className="flex-1">
              <h3 className="text-2xl font-black italic mb-2">PILOT VERIFICATION</h3>
              <p className="text-white/40 text-sm mb-8">Secure your appointment with contact credentials.</p>
              
              <div className="space-y-8 max-w-lg">
                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                    <User size={14} /> Full Name
                  </label>
                  <input 
                    type="text"
                    value={state.name}
                    onChange={(e) => setState(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 focus:outline-none focus:border-brand"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                    <PhoneIcon size={14} /> Phone Number
                  </label>
                  <input 
                    type="tel"
                    value={state.phone}
                    onChange={(e) => setState(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 focus:outline-none focus:border-brand"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-2xl">
                 <h5 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Manifest Summary</h5>
                 <div className="flex flex-wrap gap-4 text-sm font-medium">
                   <div className="flex items-center gap-2 text-white/80"><Check size={14} className="text-brand" /> {state.problems.length} Problems</div>
                   <div className="flex items-center gap-2 text-white/80"><Check size={14} className="text-brand" /> {state.bikeModel}</div>
                   <div className="flex items-center gap-2 text-white/80"><Check size={14} className="text-brand" /> {state.date} @ {state.time}</div>
                 </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-auto pt-10 flex items-center justify-between border-t border-white/10">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white disabled:opacity-0 transition-all"
            >
              <ChevronLeft size={16} /> Back
            </button>
            
            {step < 5 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="bg-white text-black px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-brand hover:text-white disabled:opacity-20 disabled:hover:bg-white disabled:hover:text-black transition-all"
              >
                PROCEED <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleConfirm}
                disabled={!isStepValid()}
                className="bg-brand text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-white hover:text-black shadow-[0_0_40px_rgba(255,26,26,0.3)] disabled:opacity-20 transition-all"
              >
                CONFIRM CALIBRATION <MessageSquare size={16} />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
