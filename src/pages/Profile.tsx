import React from 'react';
import { 
  ArrowLeft, 
  Settings, 
  Shield, 
  CreditCard, 
  Users, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Moon,
  Sun,
  Lock,
  Gift,
  Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Profile: React.FC<{ onBack: () => void, onNavigate?: (page: string) => void }> = ({ onBack, onNavigate }) => {
  const { user, isDarkMode, toggleDarkMode, logout } = useApp();

  if (!user) return null;

  const menuItems = [
    { id: 'paymentMethods', icon: CreditCard, label: 'Payment Methods', color: 'bg-blue-100 text-blue-600' },
    { id: 'privacy', icon: Shield, label: 'Privacy & Security', color: 'bg-green-100 text-green-600' },
    { id: 'lock', icon: Lock, label: 'App Lock Settings', color: 'bg-purple-100 text-purple-600' },
    { id: 'refer', icon: Users, label: 'Refer & Earn', color: 'bg-orange-100 text-orange-600' },
    { id: 'notifications', icon: Bell, label: 'Notifications', color: 'bg-red-100 text-red-600' },
    { id: 'help', icon: HelpCircle, label: 'Help & Support', color: 'bg-neutral-100 text-neutral-600' },
  ];

  return (
    <div className="pb-32 px-6 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <ArrowLeft size={18} className="text-zinc-400" />
        </button>
        <h2 className="font-serif italic text-2xl text-white">Elite Profile</h2>
        <button onClick={toggleDarkMode} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          {isDarkMode ? <Sun size={18} className="text-accent" /> : <Moon size={18} className="text-zinc-400" />}
        </button>
      </div>

      {/* Profile Info */}
      <div className="flex flex-col items-center mb-16 relative">
        <div className="relative mb-6 group">
          <div className="absolute inset-0 bg-accent/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <img src={user.avatar} alt="Profile" className="w-32 h-32 rounded-[3.5rem] border-4 border-white/5 shadow-2xl transition-transform duration-700 group-hover:scale-105 relative z-10" />
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white text-black rounded-2xl flex items-center justify-center shadow-xl z-20 transition-transform duration-500 hover:rotate-12 cursor-pointer">
            <Settings size={18} strokeWidth={2} />
          </div>
        </div>
        <h3 className="text-3xl font-serif italic text-white tracking-tight">{user.name}</h3>
        <p className="text-zinc-500 text-xs font-black uppercase tracking-[0.4em] mt-3">{user.username}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-5 mb-12">
        <div className="bg-[#0F0F0F] border border-white/5 p-8 rounded-[2.5rem] text-center group hover:border-white/10 transition-all">
          <Gift size={24} className="mx-auto mb-4 text-accent group-hover:scale-110 transition-transform" />
          <h4 className="text-2xl font-serif italic text-white tracking-tight">{user.rewardPoints.toLocaleString()}</h4>
          <p className="text-[9px] uppercase font-black text-zinc-600 tracking-[0.2em] mt-2">CAPITAL POINTS</p>
        </div>
        <div className="bg-[#0F0F0F] border border-white/5 p-8 rounded-[2.5rem] text-center group hover:border-white/10 transition-all">
          <Users size={24} className="mx-auto mb-4 text-zinc-400 group-hover:scale-110 transition-transform" />
          <h4 className="text-2xl font-serif italic text-white tracking-tight">12</h4>
          <p className="text-[9px] uppercase font-black text-zinc-600 tracking-[0.2em] mt-2">NETWORK ELITE</p>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-4 mb-12">
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => item.id === 'paymentMethods' && onNavigate?.('paymentMethods')}
            className="w-full flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 hover:border-white/10 transition-all group"
          >
            <div className="flex items-center space-x-5">
              <div className={`p-3 rounded-2xl bg-zinc-900 transition-colors group-hover:text-accent`}>
                <item.icon size={20} strokeWidth={1.5} />
              </div>
              <span className="font-bold text-[10px] uppercase tracking-widest text-zinc-300 group-hover:text-white transition-colors">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-zinc-700 group-hover:text-white transition-colors" />
          </button>
        ))}
      </div>

      <button 
        onClick={logout}
        className="w-full flex items-center justify-center space-x-3 p-6 rounded-[2.5rem] bg-white/5 border border-red-500/20 text-red-500 font-black text-[10px] uppercase tracking-[0.3em] transition-all active:scale-95 hover:bg-red-500/10"
      >
        <LogOut size={18} />
        <span>Terminate Session</span>
      </button>

      <p className="text-center text-[9px] text-zinc-700 font-bold uppercase tracking-[0.5em] mt-16 pb-12">
        Perfecto System Suite v5.4.0
      </p>
    </div>
  );
};
