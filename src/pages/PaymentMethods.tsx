import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Plus, 
  CreditCard, 
  Smartphone, 
  AtSign, 
  Trash2, 
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PaymentMethod, PaymentMethodType } from '../types';

export const PaymentMethods: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { paymentMethods, addPaymentMethod, removePaymentMethod } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [newMethodType, setNewMethodType] = useState<PaymentMethodType | null>(null);

  const getIcon = (type: PaymentMethodType) => {
    switch (type) {
      case 'credit_card':
      case 'debit_card':
        return <CreditCard size={20} strokeWidth={1.5} />;
      case 'upi':
        return <AtSign size={20} strokeWidth={1.5} />;
      case 'phone':
        return <Smartphone size={20} strokeWidth={1.5} />;
      default:
        return <CreditCard size={20} strokeWidth={1.5} />;
    }
  };

  const handleAddDemo = (type: PaymentMethodType) => {
    let pm: Omit<PaymentMethod, 'id'>;
    
    if (type === 'credit_card' || type === 'debit_card') {
      pm = {
        type,
        title: type === 'credit_card' ? 'New Visa Credit' : 'New RuPay Debit',
        subtitle: '**** 1122',
        isPrimary: false,
        cardDetails: {
          number: '1122',
          expiry: '12/30',
          holderName: 'Ajay Tirkey',
          network: type === 'credit_card' ? 'visa' : 'rupay'
        }
      };
    } else if (type === 'upi') {
      pm = {
        type,
        title: 'Secondary UPI',
        subtitle: 'ajay@okicici',
        isPrimary: false,
        upiId: 'ajay@okicici'
      };
    } else {
      pm = {
        type,
        title: 'Business Mobile',
        subtitle: '+91 91234 56789',
        isPrimary: false,
        phoneNumber: '+91 9123456789'
      };
    }

    addPaymentMethod(pm);
    setIsAdding(false);
    setNewMethodType(null);
  };

  return (
    <div className="pb-32 px-6 pt-6 min-h-screen bg-[#050505]">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <ArrowLeft size={18} className="text-zinc-400" />
        </button>
        <h2 className="font-serif italic text-2xl text-white">Payment Vault</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="p-3 bg-white text-black rounded-2xl hover:bg-zinc-200 transition-all shadow-xl shadow-white/5"
        >
          <Plus size={18} strokeWidth={2.5} />
        </button>
      </div>

      <div className="mb-10 text-center">
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] italic opacity-60">Manage your institutional credentials</p>
      </div>

      {/* Methods List */}
      <div className="space-y-4">
        {paymentMethods.map((pm, idx) => (
          <motion.div
            key={pm.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group bg-[#0F0F0F] border border-white/5 p-5 rounded-[2.5rem] flex items-center justify-between hover:border-white/10 transition-all"
          >
            <div className="flex items-center space-x-5">
              <div className="w-12 h-12 bg-zinc-900 border border-white/5 rounded-2xl flex items-center justify-center text-zinc-500 group-hover:text-accent transition-colors">
                {getIcon(pm.type)}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-sm tracking-tight text-white/90">{pm.title}</h4>
                  {pm.isPrimary && (
                    <span className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 bg-accent/10 text-accent rounded-full border border-accent/20">Primary</span>
                  )}
                </div>
                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1 italic">{pm.subtitle}</p>
              </div>
            </div>
            <button 
              onClick={() => removePaymentMethod(pm.id)}
              className="p-3 text-zinc-800 hover:text-red-500 hover:bg-red-500/5 rounded-xl transition-all"
            >
              <Trash2 size={16} strokeWidth={1.5} />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Billing Setup Section */}
      <div className="mt-16">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-8 px-4 italic">Settlement Configuration</h3>
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-accent/10 border border-accent/20 p-8 rounded-[3rem] relative overflow-hidden group cursor-pointer"
          onClick={() => { setIsAdding(true); setNewMethodType('upi'); }}
        >
          <div className="relative z-10">
            <div className="flex items-center space-x-6 mb-6">
              <div className="w-16 h-16 bg-accent rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-accent/20">
                <AtSign size={28} strokeWidth={2} />
              </div>
              <div>
                <h4 className="text-xl font-serif italic text-white tracking-tight">Set up Billing</h4>
                <p className="text-[10px] text-accent font-black uppercase tracking-[0.2em] mt-1 italic">UPI Institutional Mandate</p>
              </div>
            </div>
            <p className="text-zinc-500 text-[10px] leading-relaxed font-bold uppercase tracking-widest opacity-60">Authorize automated recurring settlements using secure UPI infrastructure for your services.</p>
            <div className="mt-8 flex items-center text-[10px] font-black uppercase tracking-widest text-white group-hover:text-accent transition-colors">
              <span>Begin Configuration</span>
              <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </motion.div>
      </div>

      {/* Add New Modal Overlay */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-end justify-center"
            onClick={() => setIsAdding(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="bg-[#0F0F0F] border border-white/10 w-full max-w-md rounded-t-[3rem] p-10 shadow-[0_-20px_60px_rgba(0,0,0,0.8)]"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-center mb-10">
                <div className="w-16 h-1.5 bg-zinc-800 rounded-full cursor-pointer" onClick={() => setIsAdding(false)}></div>
              </div>

              <h3 className="text-3xl font-serif italic text-white mb-8 tracking-tight text-center">New Verification</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  { id: 'credit_card', label: 'Credit Card', icon: CreditCard },
                  { id: 'debit_card', label: 'Debit Card', icon: CreditCard },
                  { id: 'upi', label: 'UPI ID', icon: AtSign },
                  { id: 'phone', label: 'Mobile Link', icon: Smartphone }
                ].map((mt) => (
                  <button
                    key={mt.id}
                    onClick={() => handleAddDemo(mt.id as PaymentMethodType)}
                    className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 hover:border-white/10 transition-all group"
                  >
                    <mt.icon size={24} strokeWidth={1.5} className="text-zinc-500 group-hover:text-accent mb-3 transition-colors" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-white">{mt.label}</span>
                  </button>
                ))}
              </div>

              <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 flex items-center space-x-4 mb-8">
                <ShieldCheck size={20} className="text-accent" />
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">All methods are encrypted with AES-256 institutional standards.</p>
              </div>

              <button 
                onClick={() => setIsAdding(false)}
                className="w-full py-5 bg-white text-black rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-zinc-200 transition-all"
              >
                Cancel Operations
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-center text-[9px] text-zinc-700 font-bold uppercase tracking-[0.5em] mt-16 pb-12">
        Perfecto Secure Vault v2.1
      </p>
    </div>
  );
};
