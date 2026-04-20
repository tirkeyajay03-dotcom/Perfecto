import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Analytics: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { transactions } = useApp();

  const data = [
    { name: 'Mon', amount: 2400 },
    { name: 'Tue', amount: 1398 },
    { name: 'Wed', amount: 9800 },
    { name: 'Thu', amount: 3908 },
    { name: 'Fri', amount: 4800 },
    { name: 'Sat', amount: 3800 },
    { name: 'Sun', amount: 4300 },
  ];

  const categoryData = [
    { name: 'Food', value: 400, color: '#FFBD33' },
    { name: 'Shopping', value: 300, color: '#33FF57' },
    { name: 'Travel', value: 300, color: '#3357FF' },
    { name: 'Rent', value: 200, color: '#FF33E9' },
  ];

  return (
    <div className="pb-32 px-6 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <ArrowLeft size={18} className="text-zinc-400" />
        </button>
        <h2 className="font-serif italic text-2xl text-white">Smart Insights</h2>
        <button className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <Calendar size={18} className="text-zinc-400" />
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-5 mb-10">
        <div className="bg-[#0F0F0F] border border-white/5 p-6 rounded-[2.5rem]">
          <div className="flex items-center gap-2 text-green-500 mb-3">
            <div className="p-2 bg-green-500/10 rounded-xl">
              <TrendingUp size={14} />
            </div>
            <span className="text-[10px] uppercase font-black tracking-widest italic">Inflow</span>
          </div>
          <h3 className="text-2xl font-serif italic text-white tracking-tight">₹42,500</h3>
          <p className="text-[10px] text-zinc-500 font-bold mt-1 tracking-wider">+12.5% THIS PERIOD</p>
        </div>
        <div className="bg-[#0F0F0F] border border-white/5 p-6 rounded-[2.5rem]">
          <div className="flex items-center gap-2 text-zinc-400 mb-3">
            <div className="p-2 bg-white/5 rounded-xl">
              <TrendingDown size={14} />
            </div>
            <span className="text-[10px] uppercase font-black tracking-widest italic">Outflow</span>
          </div>
          <h3 className="text-2xl font-serif italic text-white tracking-tight">₹18,240</h3>
          <p className="text-[10px] text-zinc-500 font-bold mt-1 tracking-wider">-2.4% THIS PERIOD</p>
        </div>
      </div>

      {/* Spending Chart */}
      <div className="bg-[#0F0F0F] border border-white/5 p-8 rounded-[2.5rem] mb-10 overflow-visible h-80">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-8 italic flex items-center">
          Weekly Capital Flow
          <span className="ml-auto px-3 py-1 bg-white/5 rounded-full text-[9px] text-zinc-600 font-black tracking-tighter">PHASE 4</span>
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1A1A1A" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fill: '#525252', fontWeight: 800 }} 
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)', radius: [8, 8, 0, 0] }} 
              contentStyle={{ backgroundColor: '#0F0F0F', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
            />
            <Bar dataKey="amount" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* AI Expense Manager (Mock) */}
      <div className="bg-accent rounded-[2.5rem] p-8 text-white mb-10 relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-white/10 rounded-2xl">
              <Sparkles size={20} className="text-white" />
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-widest italic">AI Strategy</h3>
          </div>
          <p className="text-lg font-serif italic text-white mb-8 leading-relaxed max-w-[260px]">
            "You could save <span className="text-white font-bold underline underline-offset-4">₹2,400</span> monthly by optimizing your current subscription plans."
          </p>
          <button className="w-full py-4 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-zinc-200 transition-colors">
            Optimize Portfolio
          </button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl glow-element"></div>
      </div>

      {/* Category Distribution */}
      <div className="bg-[#0F0F0F] border border-white/5 p-8 rounded-[2.5rem]">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-8 italic">Category Diversification</h3>
        <div className="flex items-center">
          <div className="w-1/2 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-1/2 space-y-4">
            {categoryData.map((cat, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="font-bold text-zinc-400 uppercase tracking-widest">{cat.name}</span>
                  </div>
                  <span className="font-mono text-zinc-200">24%</span>
                </div>
                <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-accent opacity-60" style={{ width: '24%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
