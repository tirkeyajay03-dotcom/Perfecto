import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Flashlight, Image, X, Scan as ScanIcon, Zap } from 'lucide-react';

export const Scan: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [flashlight, setFlashlight] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950 text-white flex flex-col font-sans">
      {/* Viewport Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Scanning Line */}
        <motion.div 
          animate={{ top: ['20%', '80%', '20%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-8 right-8 h-1 accent-gradient blur-sm z-20"
        />
        
        {/* Corner Borders */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="w-[280px] h-[280px] relative">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-accent rounded-tl-3xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-accent rounded-tr-3xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-accent rounded-bl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-accent rounded-br-3xl"></div>
          </div>
        </div>

        {/* Darkened area */}
        <div className="absolute bg-black/60 top-0 left-0 right-0 h-[calc(50vh-140px)]"></div>
        <div className="absolute bg-black/60 bottom-0 left-0 right-0 h-[calc(50vh-140px)]"></div>
        <div className="absolute bg-black/60 top-[calc(50vh-140px)] bottom-[calc(50vh-140px)] left-0 w-[calc(50vw-140px)]"></div>
        <div className="absolute bg-black/60 top-[calc(50vh-140px)] bottom-[calc(50vh-140px)] right-0 w-[calc(50vw-140px)]"></div>
      </div>

      {/* Header */}
      <div className="relative z-30 flex items-center justify-between p-10">
        <button onClick={onBack} className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <X size={18} />
        </button>
        <div className="flex items-center space-x-3 bg-white/5 border border-white/5 px-6 py-3 rounded-[2rem]">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#6366F1] animate-pulse"></span>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] font-serif italic text-white/80">Optical Authentication</span>
        </div>
        <div className="w-12"></div>
      </div>

      {/* Content */}
      <div className="relative z-30 flex-1 flex flex-col items-center justify-end pb-32 text-center px-8">
        <h2 className="text-3xl font-serif italic font-light text-white mb-4 tracking-tight">Focus QR Target</h2>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.3em] max-w-[280px] leading-relaxed mb-16 italic opacity-60">System is ready for institutional settlement via QR interface.</p>
        
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setFlashlight(!flashlight)}
            className={`flex flex-col items-center space-y-3 p-6 rounded-[2.5rem] border transition-all duration-500 group ${flashlight ? 'bg-white border-white text-black' : 'bg-white/5 border-white/5 text-zinc-400'}`}
          >
            <Flashlight size={22} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
            <span className="text-[9px] font-black uppercase tracking-widest italic">Illumination</span>
          </button>
          <button className="flex flex-col items-center space-y-3 p-6 rounded-[2.5rem] bg-white/5 border border-white/5 text-zinc-400 hover:bg-white/10 transition-all group">
            <Image size={22} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
            <span className="text-[9px] font-black uppercase tracking-widest italic">Library</span>
          </button>
          <button className="flex flex-col items-center space-y-3 p-6 rounded-[2.5rem] bg-white text-black border border-white hover:bg-zinc-200 transition-all group shadow-xl shadow-white/5">
            <ScanIcon size={22} strokeWidth={2} className="group-hover:scale-110 transition-transform" />
            <span className="text-[9px] font-black uppercase tracking-widest">Interface</span>
          </button>
        </div>
      </div>

      {/* Mocking Background Camera (SVG) */}
      <div className="absolute inset-0 -z-50 bg-[#0F0F0F] opacity-50 flex items-center justify-center">
        <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      </div>
    </div>
  );
};
