import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, Lock, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthScreen: React.FC = () => {
  const [step, setStep] = useState<'splash' | 'login' | 'otp'>('splash');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useApp();

  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => setStep('login'), 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleLogin = () => {
    if (phone.length < 10) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleVerify = async () => {
    if (otp.length < 4) return;
    setIsLoading(true);
    const success = await login(phone, otp);
    if (!success) {
      setIsLoading(false);
      alert('Invalid OTP. Hint: Use 1234');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-hidden relative font-sans">
      <AnimatePresence mode="wait">
        {step === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15, stiffness: 100 }}
              className="w-20 h-20 bg-accent rounded-[2.5rem] flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(99,102,241,0.2)]"
            >
              <Zap className="w-10 h-10 text-white" strokeWidth={2.5} />
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-5xl font-serif font-light italic tracking-tight text-white"
            >
              Perfecto
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1 }}
              className="mt-4 text-[10px] font-black tracking-[0.6em] text-neutral-400 uppercase"
            >
              Global Fintech Super App
            </motion.p>
          </motion.div>
        )}

        {(step === 'login' || step === 'otp') && (
          <motion.div
            key="auth"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col h-full min-h-screen px-8 pt-24 pb-12 relative z-10"
          >
            <div className="mb-16">
              <div className="w-14 h-14 bg-white/5 border border-white/5 rounded-3xl flex items-center justify-center mb-8">
                <ShieldCheck className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-4xl font-serif italic font-light mb-4">
                {step === 'login' ? 'Private Banking' : 'Security Shield'}
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-[260px]">
                {step === 'login' 
                  ? 'Access your global portfolio with institutional-grade security.' 
                  : `We've issued a secure key to ${phone}. Enter it to authenticate.`}
              </p>
            </div>

            <div className="flex-1 space-y-8">
              {step === 'login' ? (
                <div className="bg-white/5 border border-white/5 rounded-[2rem] p-8 focus-within:border-accent/40 transition-all">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-4 block italic">Identification</label>
                  <div className="flex items-center space-x-4">
                    <span className="text-xl font-serif italic text-zinc-400">+91</span>
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      className="bg-transparent border-none outline-none text-2xl font-serif italic w-full placeholder:text-zinc-800"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-white/5 border border-white/5 rounded-[2rem] p-8 focus-within:border-accent/40 transition-all">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-4 block italic">Authentication Key</label>
                  <div className="flex items-center space-x-4">
                    <Lock size={20} className="text-zinc-700" />
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="••••"
                      className="bg-transparent border-none outline-none text-4xl font-serif tracking-[0.3em] w-full"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-4 px-2 opacity-60">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 animate-pulse"></div>
                <p className="text-[10px] text-zinc-500 font-medium leading-relaxed tracking-wider">
                  ENCRYPTED END-TO-END DATA TRANSMISSION. <br/>
                  AES-256 BANKING STANDARDS APPLIED.
                </p>
              </div>
            </div>

            <button
              onClick={step === 'login' ? handleLogin : handleVerify}
              disabled={isLoading || (step === 'login' ? phone.length < 10 : otp.length < 4)}
              className="w-full bg-white text-black py-6 rounded-[2rem] font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center space-x-3 disabled:opacity-50 transition-all active:scale-95 shadow-[0_20px_40px_rgba(255,255,255,0.05)]"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{step === 'login' ? 'Initialize' : 'Authenticate'}</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Circles */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 -left-32 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
};
