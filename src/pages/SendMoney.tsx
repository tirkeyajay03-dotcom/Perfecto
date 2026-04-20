import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Phone, 
  AtSign, 
  User, 
  ChevronRight, 
  Zap, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SendMoney: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addTransaction, user } = useApp();
  const [step, setStep] = useState<'search' | 'amount' | 'success'>('search');
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const contacts = [
    { name: 'Rahul Sharma', handle: '@rahul_pay', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul' },
    { name: 'Sneha Gupta', handle: '@sneha_office', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha' },
    { name: 'Deepak Kumar', handle: '@deepak_vibe', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Deepak' },
    { name: 'Priya Singh', handle: '@priya_123', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya' },
  ];

  const handleSend = () => {
    if (!amount || isNaN(Number(amount))) return;
    
    addTransaction({
      type: 'send',
      title: `Sent to ${selectedContact.name}`,
      description: note || 'Money transfer',
      amount: Number(amount),
      currency: 'INR',
      status: 'success',
      category: 'Transfer',
      to: selectedContact.handle,
      referenceId: `REF${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    });
    
    setStep('success');
  };

  return (
    <div className="pb-32 px-6 pt-6 min-h-screen">
      <AnimatePresence mode="wait">
        {step === 'search' && (
          <motion.div
            key="search"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <div className="flex items-center justify-between mb-10">
              <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                <ArrowLeft size={18} className="text-zinc-400" />
              </button>
              <h2 className="font-serif italic text-2xl text-white">Direct Settlement</h2>
              <div className="w-10"></div>
            </div>

            <div className="bg-white/5 border border-white/5 px-5 py-4 rounded-[2rem] flex items-center space-x-4 mb-10 focus-within:border-white/10 transition-all">
              <Search size={18} className="text-zinc-600" />
              <input 
                type="text" 
                placeholder="Name, Phone, or @handle" 
                className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-full placeholder:text-zinc-800"
              />
            </div>

            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-8 px-4 italic">Frequent Counterparties</h3>
            <div className="space-y-4">
              {contacts.map((contact, idx) => (
                <div 
                  key={idx}
                  onClick={() => { setSelectedContact(contact); setStep('amount'); }}
                  className="bg-[#0F0F0F] border border-white/5 p-4 rounded-[2.5rem] flex items-center justify-between group cursor-pointer hover:border-white/10 transition-all"
                >
                  <div className="flex items-center space-x-5">
                    <img src={contact.image} alt={contact.name} className="w-14 h-14 rounded-[1.5rem] border border-white/5 shadow-2xl group-hover:scale-105 transition-transform duration-500" />
                    <div>
                      <h4 className="font-bold text-sm tracking-tight text-white/90 group-hover:text-white transition-colors">{contact.name}</h4>
                      <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1 italic">{contact.handle}</p>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-zinc-900 border border-white/5 rounded-2xl flex items-center justify-center text-zinc-700 group-hover:text-white transition-colors">
                    <ChevronRight size={18} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'amount' && selectedContact && (
          <motion.div
            key="amount"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="flex flex-col h-[calc(100vh-120px)]"
          >
            <div className="flex items-center justify-between mb-16">
              <button onClick={() => setStep('search')} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                <ArrowLeft size={18} className="text-zinc-400" />
              </button>
              <div className="flex flex-col items-center">
                <img src={selectedContact.image} alt="" className="w-16 h-16 rounded-[1.5rem] border-2 border-white/5 mb-3 shadow-2xl" />
                <h4 className="font-serif italic text-lg text-white">To: {selectedContact.name}</h4>
              </div>
              <div className="w-12"></div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <span className="text-[10px] font-black text-zinc-600 mb-6 uppercase tracking-[0.4em] italic">Allocation Amount</span>
              <div className="flex items-center justify-center mb-10">
                <span className="text-5xl font-serif italic text-accent mr-3">₹</span>
                <input
                  type="text"
                  autoFocus
                  placeholder="0"
                  className="bg-transparent border-none outline-none text-8xl font-serif italic font-light w-64 text-center placeholder:text-zinc-900 text-white"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                />
              </div>
              <div className="bg-white/5 border border-white/5 px-8 py-5 rounded-[2.5rem] w-full mb-16 flex items-center space-x-5 focus-within:border-white/10 transition-all">
                <Zap size={20} className="text-zinc-700" strokeWidth={1} />
                <input
                  type="text"
                  placeholder="Purpose of settlement (Optional)"
                  className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-full placeholder:text-zinc-800 text-zinc-400"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
              
              <div className="flex items-center space-x-4 text-zinc-700 text-[9px] font-black uppercase tracking-[0.3em] bg-white/5 px-6 py-3 rounded-full border border-white/5">
                <ShieldCheck size={14} className="text-accent" />
                <span>Institutional Shield Active</span>
              </div>
            </div>

            <button
              onClick={handleSend}
              disabled={!amount || Number(amount) < 1}
              className="w-full bg-white text-black py-7 rounded-[2.5rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-[0_20px_40px_rgba(255,255,255,0.05)] disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-[0.98] hover:bg-zinc-200"
            >
              Verify & Authorize Payment
            </button>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-[calc(100vh-120px)] text-center px-4"
          >
            <div className="relative mb-12">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", delay: 0.2, damping: 15 }}
                className="w-40 h-40 bg-zinc-900 border border-white/10 rounded-[3.5rem] flex items-center justify-center shadow-2xl relative z-10 overflow-hidden"
              >
                <div className="absolute inset-0 bg-accent/10 animate-pulse"></div>
                <CheckCircle2 className="w-20 h-20 text-accent relative z-10" strokeWidth={1} />
              </motion.div>
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>
            </div>
            
            <h2 className="text-4xl font-serif italic text-white mb-4 tracking-tight">Settlement Confirmed</h2>
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.4em] mb-16 max-w-[280px] leading-relaxed italic opacity-80">
              ₹{amount} successfully allocated to {selectedContact?.name}. 
              <br />  
              <span className="text-accent mt-3 block">+50 Capital Points Granted</span>
            </p>
            
            <div className="w-full space-y-5">
              <button 
                onClick={onBack}
                className="w-full bg-white text-black py-7 rounded-[2.5rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-2xl hover:bg-zinc-200 transition-all active:scale-[0.98]"
              >
                Return to Command Center
              </button>
              <button className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.4em] hover:text-white transition-colors py-2 italic border-b border-zinc-900 hover:border-accent">
                Download Audit Receipt
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
