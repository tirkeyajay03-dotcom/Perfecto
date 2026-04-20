import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, Smartphone, Delete, Circle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AppLockScreen: React.FC = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const { pin: savedPin, setLockState, user } = useApp();

  const handleKeyPress = (val: string) => {
    if (pin.length < 4) {
      const newPin = pin + val;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === savedPin) {
          setTimeout(() => setLockState(false), 300);
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 1000);
        }
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#050505] text-white flex flex-col p-10 pb-16 font-sans overflow-hidden">
      <div className="mt-16 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative mb-10 group"
        >
          <div className="absolute inset-0 bg-accent/20 rounded-[3rem] blur-3xl glow-element opacity-50"></div>
          <img src={user?.avatar} alt="User" className="w-24 h-24 rounded-[3rem] border-2 border-white/5 mx-auto relative z-10 shadow-2xl transition-transform duration-700 group-hover:scale-105" />
        </motion.div>
        <h2 className="text-3xl font-serif italic text-white tracking-tight mb-3">Welcome Back</h2>
        <p className="text-zinc-600 text-[9px] font-black uppercase tracking-[0.4em] italic opacity-70">Security Authorization Required</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className={`flex space-x-8 mb-16 ${error ? 'animate-shake' : ''}`}>
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{ 
                scale: pin.length > i ? 1.4 : 1,
                backgroundColor: pin.length > i ? '#6366F1' : 'rgba(255,255,255,0.05)',
                boxShadow: pin.length > i ? '0 0 20px rgba(99,102,241,0.6)' : 'none'
              }}
              className="w-3.5 h-3.5 rounded-full border border-white/5"
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-y-10 gap-x-12 max-w-xs mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleKeyPress(num.toString())}
              className="w-20 h-20 rounded-full flex flex-col items-center justify-center hover:bg-white/5 active:scale-90 transition-all group"
            >
              <span className="text-3xl font-serif italic text-zinc-300 group-hover:text-white transition-colors">{num}</span>
            </button>
          ))}
          <button className="w-20 h-20 rounded-full flex items-center justify-center hover:bg-white/5 active:scale-90 transition-all opacity-20">
            <Fingerprint size={28} strokeWidth={1} />
          </button>
          <button
            onClick={() => handleKeyPress('0')}
            className="w-20 h-20 rounded-full flex items-center justify-center hover:bg-white/5 active:scale-90 transition-all group"
          >
            <span className="text-3xl font-serif italic text-zinc-300 group-hover:text-white">{0}</span>
          </button>
          <button
            onClick={handleDelete}
            onContextMenu={(e) => { e.preventDefault(); setPin(''); }}
            className="w-20 h-20 rounded-full flex items-center justify-center hover:bg-red-500/5 text-zinc-700 hover:text-red-500 active:scale-90 transition-all"
          >
            <Delete size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="text-center">
          <button className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] hover:text-accent transition-colors italic border-b border-zinc-900 pb-1">Reset Authorization</button>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};
