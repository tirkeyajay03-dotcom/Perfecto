import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Smartphone, 
  Wifi, 
  Zap, 
  Droplets, 
  Flame, 
  CreditCard, 
  Car, 
  Tv, 
  ShieldCheck,
  Search,
  ChevronRight
} from 'lucide-react';

export const Services: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const categories = [
    {
      title: 'Recharges',
      items: [
        { icon: Smartphone, label: 'Mobile Prepaid', desc: 'Instant recharge' },
        { icon: Tv, label: 'DTH', desc: 'All providers' },
        { icon: Smartphone, label: 'Mobile Postpaid', desc: 'Pay bill' },
        { icon: Wifi, label: 'Broadband', desc: 'Internet' },
      ]
    },
    {
      title: 'Utilities',
      items: [
        { icon: Zap, label: 'Electricity', desc: 'Power boards' },
        { icon: Droplets, label: 'Water', desc: 'Water boards' },
        { icon: Flame, label: 'Piped Gas', desc: 'Gas bill' },
        { icon: CreditCard, label: 'Loan Repayment', desc: 'EMI' },
      ]
    },
    {
      title: 'Insurance & Others',
      items: [
        { icon: ShieldCheck, label: 'Insurance', desc: 'New & Renew' },
        { icon: Car, label: 'Fastag', desc: 'Toll payments' },
        { icon: Tv, label: 'Cable TV', desc: 'Monthly bill' },
      ]
    }
  ];

  return (
    <div className="pb-32 px-6 pt-6">
      <div className="flex items-center justify-between mb-10">
        <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <ArrowLeft size={18} className="text-zinc-400" />
        </button>
        <h2 className="font-serif italic text-2xl text-white">Global Services</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white/5 border border-white/5 px-5 py-4 rounded-[2rem] flex items-center space-x-4 mb-10 focus-within:border-white/10 transition-all">
        <Search size={18} className="text-zinc-500" />
        <input type="text" placeholder="Search institutional providers..." className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-full placeholder:text-zinc-700" />
      </div>

      <div className="space-y-12">
        {categories.map((cat, idx) => (
          <div key={idx}>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-8 px-4 italic">{cat.title}</h3>
            <div className="grid grid-cols-2 gap-5">
              {cat.items.map((item, i) => (
                <motion.button 
                  key={i}
                  whileHover={{ y: -4 }}
                  className="bg-[#0F0F0F] border border-white/5 p-6 rounded-[2.5rem] flex flex-col items-start text-left space-y-5 hover:border-white/10 transition-all group"
                >
                  <div className="bg-zinc-900 border border-white/5 p-3.5 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                    <item.icon size={20} className="text-zinc-400 group-hover:text-accent transition-colors" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-zinc-300 group-hover:text-white transition-colors">{item.label}</h4>
                    <p className="text-[9px] text-zinc-600 font-bold uppercase mt-1 tracking-wider italic">{item.desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
