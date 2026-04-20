import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Send, 
  ArrowDownLeft, 
  Smartphone, 
  Wifi, 
  Zap, 
  Droplets, 
  Flame, 
  CreditCard, 
  ArrowUpRight,
  TrendingUp,
  Eye,
  EyeOff,
  Bell,
  Search,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { user, transactions, bills } = useApp();
  const [showBalance, setShowBalance] = useState(true);

  if (!user) return null;

  const quickActions = [
    { id: 'send', icon: Send, label: 'Send', color: 'bg-blue-500', route: 'send' },
    { id: 'receive', icon: ArrowDownLeft, label: 'Receive', color: 'bg-green-500', route: 'receive' },
    { id: 'add', icon: Plus, label: 'Add Money', color: 'bg-purple-500', route: 'add_money' },
    { id: 'pay', icon: TrendingUp, label: 'Equity', color: 'bg-orange-500', route: 'analytics' },
  ];

  const services = [
    { icon: Smartphone, label: 'Mobile', route: 'recharge' },
    { icon: Wifi, label: 'Broadband', route: 'recharge' },
    { icon: Zap, label: 'Electricity', route: 'bills' },
    { icon: Droplets, label: 'Water', route: 'bills' },
    { icon: Flame, label: 'Gas', route: 'bills' },
    { icon: CreditCard, label: 'Loan', route: 'bills' },
  ];

  return (
    <div className="pb-32 px-6 pt-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-10">
        <div className="flex flex-col">
          <h1 className="font-serif text-3xl font-light italic text-white leading-none">
            Perfecto <span className="text-zinc-500 text-sm font-sans italic not-italic font-normal ml-2 tracking-widest uppercase">Fintech</span>
          </h1>
          <p className="text-zinc-500 text-xs mt-2 font-medium">
            Welcome back, {user.name.split(' ')[0]} • <span className="text-accent">Verified Elite</span>
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#10B981]"></span>
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60">System Online</span>
          </div>
          <button className="p-3 bg-white/5 rounded-2xl border border-white/5 hover:border-white/20 transition-all">
            <Bell className="w-5 h-5 text-zinc-400" />
          </button>
        </div>
      </header>

      {/* Hero Card / Wallet */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="premium-card bg-gradient-to-br from-[#121212] to-[#0A0A0A] text-white mb-10 group min-h-[220px] flex flex-col justify-between"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Global Portfolio Balance</span>
              <div className="flex items-baseline gap-2">
                <h2 className="text-4xl font-serif font-light text-white italic tracking-tight">
                  {showBalance ? `₹${user.balances.INR.toLocaleString()}` : '••••••'}
                </h2>
                <button onClick={() => setShowBalance(!showBalance)} className="opacity-30 hover:opacity-100 transition-opacity">
                  {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onNavigate('add_money')}
                className="px-4 py-2.5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5"
              >
                Add
              </button>
              <button className="px-4 py-2.5 bg-white/5 text-white text-[10px] font-black uppercase tracking-widest rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                Redeem
              </button>
            </div>
          </div>
          
          <div className="flex justify-between items-end mt-4">
            <div className="flex flex-col gap-3">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">Frequent Contacts</span>
              <div className="flex -space-x-3">
                {['JD', 'AM', 'SK'].map((initials, i) => (
                  <div key={i} className={`w-9 h-9 rounded-xl border-2 border-[#0A0A0A] flex items-center justify-center text-[10px] font-bold ${i === 1 ? 'bg-accent text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                    {initials}
                  </div>
                ))}
                <div className="w-9 h-9 rounded-xl border-2 border-[#0A0A0A] bg-zinc-900 flex items-center justify-center text-lg font-light text-zinc-500 hover:text-white transition-colors cursor-pointer">+</div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1 italic">Reward Points</p>
              <p className="text-xl font-serif italic text-accent">{user.rewardPoints.toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/10 blur-[80px] rounded-full glow-element"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none"></div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        {quickActions.map((action, idx) => (
          <motion.button
            key={idx}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => onNavigate(action.route)}
            className="flex flex-col items-center space-y-3 group"
          >
            <div className={`bg-white/5 border border-white/5 w-16 h-16 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rounded-2xl group-hover:border-white/20 group-hover:bg-white/10 group-active:scale-95`}>
              <action.icon className={`w-6 h-6 ${action.route === 'send' ? 'text-accent' : action.route === 'receive' ? 'text-success' : 'text-zinc-300'}`} strokeWidth={1.5} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Services Section */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-6 px-1">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 italic">Bill Settlements</h3>
          <button className="text-accent text-[10px] font-black uppercase tracking-widest" onClick={() => onNavigate('services')}>Manage All</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {services.map((service, idx) => (
            <button 
              key={idx}
              onClick={() => onNavigate(service.route)}
              className="bg-white/5 border border-white/5 p-5 rounded-[2rem] flex flex-col items-center space-y-4 hover:bg-white/10 hover:border-white/10 transition-all duration-300 group"
            >
              <div className="bg-zinc-900 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                <service.icon className="w-5 h-5 text-zinc-400 group-hover:text-accent transition-colors" strokeWidth={1.5} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors text-center">{service.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 mb-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 italic">Global Activity</h3>
          <button className="text-zinc-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors" onClick={() => onNavigate('transactions')}>Archive</button>
        </div>
        <div className="space-y-6">
          {transactions.slice(0, 3).map((tx, idx) => (
            <div key={idx} className="flex items-center justify-between group cursor-pointer" onClick={() => onNavigate('transactions')}>
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center ${tx.type === 'receive' ? 'bg-green-500/10 text-green-500' : 'bg-zinc-900 text-zinc-500'}`}>
                  {tx.type === 'send' ? <ArrowUpRight size={20} strokeWidth={1.5} /> : tx.type === 'receive' ? <ArrowDownLeft size={20} strokeWidth={1.5} /> : <CreditCard size={20} strokeWidth={1.5} />}
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight group-hover:text-white transition-colors">{tx.title}</h4>
                  <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider mt-0.5">{new Date(tx.date).toLocaleDateString([], { day: 'numeric', month: 'short' })} • {tx.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium font-mono text-sm ${tx.type === 'receive' ? 'text-green-400' : 'text-zinc-200'}`}>
                  {tx.type === 'receive' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                </p>
                <p className="text-[9px] text-zinc-600 font-black uppercase mt-0.5 tracking-widest">Settled</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
