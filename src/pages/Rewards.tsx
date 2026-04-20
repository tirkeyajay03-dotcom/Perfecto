import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Gift, 
  Star, 
  Users, 
  ChevronRight, 
  Zap, 
  Trophy,
  Copy,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Rewards: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { user } = useApp();
  const [copied, setCopied] = React.useState(false);

  const copyCode = () => {
    if (user?.referralCode) {
      navigator.clipboard.writeText(user.referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const offers = [
    { title: 'Zomato 50% Off', desc: 'On orders above ₹499', code: 'ZOMPERF', color: 'bg-red-500' },
    { title: 'Uber Ride Free', desc: 'Get up to ₹200 off', code: 'UBERGO', color: 'bg-black' },
    { title: 'Amazon Gift Card', desc: 'Redeem for 500 points', code: 'AMZ500', color: 'bg-orange-500' },
  ];

  if (!user) return null;

  return (
    <div className="pb-32 px-6 pt-6">
      <div className="flex items-center justify-between mb-10">
        <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <ArrowLeft size={18} className="text-zinc-400" />
        </button>
        <h2 className="font-serif italic text-2xl text-white">Elite Privileges</h2>
        <div className="w-10"></div>
      </div>

      {/* Rewards Card */}
      <div className="bg-accent rounded-[2.5rem] p-8 text-white mb-10 relative overflow-hidden group">
        <div className="relative z-10 flex justify-between items-start mb-12">
          <div>
            <p className="text-white/60 text-[9px] font-black uppercase tracking-[0.4em] mb-3 italic">Capital Points Balance</p>
            <h3 className="text-5xl font-serif italic font-light tracking-tight">{user.rewardPoints.toLocaleString()}</h3>
          </div>
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
            <Trophy size={32} strokeWidth={1.5} />
          </div>
        </div>
        <div className="relative z-10 flex space-x-3">
          <button className="flex-1 py-4 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-zinc-200 transition-colors">Redeem</button>
          <button className="flex-1 py-4 bg-white/10 text-white border border-white/10 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/20 transition-colors tracking-widest">History</button>
        </div>
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/20 rounded-full blur-[60px] glow-element"></div>
      </div>

      {/* Referral Section */}
      <section className="mb-12">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-8 px-4 italic">Expand the Network</h3>
        <div className="bg-[#0F0F0F] border border-white/5 p-8 rounded-[2.5rem] relative group overflow-hidden">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-16 h-16 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500">
              <Users size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-tight">Invite Associates</h4>
              <p className="text-xs text-zinc-500 leading-relaxed mt-1">Earn ₹200 for every elite member added to your network.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex-1 bg-zinc-900 border border-white/5 p-5 rounded-2xl flex items-center justify-between group-hover:border-accent/40 transition-colors">
              <span className="font-serif italic text-lg tracking-[0.1em] text-white/90">{user.referralCode}</span>
              <button onClick={copyCode} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                {copied ? <Check size={18} className="text-success" /> : <Copy size={18} className="text-zinc-500" />}
              </button>
            </div>
            <button className="bg-white text-black p-5 rounded-2xl font-black text-[9px] uppercase tracking-widest shadow-lg shadow-white/5 hover:bg-zinc-200 transition-colors">SHARE</button>
          </div>
        </div>
      </section>

      {/* Exclusive Coupons */}
      <section>
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-8 px-4 italic">Active Invitations</h3>
        <div className="space-y-5">
          {offers.map((offer, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ x: 4 }}
              className="flex bg-[#0F0F0F] border border-white/5 rounded-[2.5rem] overflow-hidden group hover:border-white/10 transition-all cursor-pointer"
            >
              <div className={`${offer.color} w-24 flex items-center justify-center text-white p-6 opacity-80 group-hover:opacity-100 transition-opacity`}>
                <Gift size={28} strokeWidth={1.5} />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-center">
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-zinc-300 group-hover:text-white transition-colors">{offer.title}</h4>
                <p className="text-[9px] text-zinc-600 font-bold uppercase mt-1 tracking-[0.1em] italic">{offer.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-white/5 text-zinc-500 py-1.5 px-3 rounded-lg border border-white/5 group-hover:text-zinc-300 transition-colors">KEY: {offer.code}</span>
                  <ChevronRight size={16} className="text-zinc-700 group-hover:text-white transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
