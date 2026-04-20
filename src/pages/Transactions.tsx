import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard,
  ChevronRight,
  Download,
  Share2,
  FileText
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Transaction } from '../types';

export const Transactions: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { transactions } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'send' | 'receive' | 'bill'>('all');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         tx.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || tx.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="pb-32 px-6 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
          <ArrowLeft size={18} className="text-zinc-400" />
        </button>
        <h2 className="font-serif italic text-2xl text-white">Archives</h2>
        <div className="w-10"></div>
      </div>

      {/* Search & Filter */}
      <div className="flex space-x-3 mb-8">
        <div className="flex-1 bg-white/5 border border-white/5 px-5 py-3 rounded-[2rem] flex items-center space-x-4 focus-within:border-white/10 transition-all">
          <Search size={18} className="text-zinc-600" />
          <input 
            type="text" 
            placeholder="Search credentials..." 
            className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-full placeholder:text-zinc-800"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="bg-white/5 border border-white/5 p-4 rounded-[1.5rem] hover:bg-white/10 transition-all">
          <Filter size={18} className="text-zinc-500" />
        </button>
      </div>

      {/* Categories */}
      <div className="flex space-x-3 overflow-x-auto no-scrollbar mb-10 -mx-6 px-6">
        {['all', 'send', 'receive', 'bill', 'recharge'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type as any)}
            className={`px-6 py-3 rounded-2xl whitespace-nowrap text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${filterType === type ? 'bg-white text-black shadow-lg shadow-white/5' : 'bg-white/5 border border-white/5 text-zinc-500 hover:text-zinc-300'}`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {filteredTransactions.map((tx, idx) => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => setSelectedTx(tx)}
            className="bg-[#0F0F0F] border border-white/5 p-5 rounded-[2.5rem] flex items-center justify-between group cursor-pointer hover:border-white/10 transition-all"
          >
            <div className="flex items-center space-x-5">
              <div className={`w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center ${tx.type === 'receive' ? 'bg-green-500/10 text-green-500' : 'bg-zinc-900 text-zinc-500'}`}>
                {tx.type === 'send' ? <ArrowUpRight size={20} strokeWidth={1.5} /> : tx.type === 'receive' ? <ArrowDownLeft size={20} strokeWidth={1.5} /> : <CreditCard size={20} strokeWidth={1.5} />}
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-tight group-hover:text-white transition-colors">{tx.title}</h4>
                <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-[0.1em] mt-1 italic">{new Date(tx.date).toLocaleDateString([], { day: 'numeric', month: 'short' })} • {tx.category}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className={`font-medium font-mono text-sm ${tx.type === 'receive' ? 'text-green-400' : 'text-zinc-200'}`}>
                  {tx.type === 'receive' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                </p>
                <p className={`text-[8px] font-black uppercase tracking-widest mt-1 ${tx.status === 'success' ? 'text-zinc-600' : 'text-red-500/60'}`}>
                  {tx.status}
                </p>
              </div>
              <ChevronRight size={18} className="text-zinc-800 group-hover:text-white transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Transaction Details Modal */}
      <AnimatePresence>
        {selectedTx && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-end justify-center p-6"
            onClick={() => setSelectedTx(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="bg-[#0F0F0F] border border-white/10 w-full max-w-md rounded-[3rem] overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.8)]"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-10 relative">
                <div className="flex justify-center mb-10">
                  <div className="w-16 h-1.5 bg-zinc-800 rounded-full cursor-pointer hover:bg-zinc-700 transition-colors" onClick={() => setSelectedTx(null)}></div>
                </div>

                <div className="text-center mb-12">
                  <div className={`w-24 h-24 rounded-[2.5rem] mx-auto border border-white/5 flex items-center justify-center mb-6 ${selectedTx.type === 'receive' ? 'bg-green-500/10 text-green-500 shadow-[0_0_40px_rgba(16,185,129,0.1)]' : 'bg-zinc-900 text-zinc-500'}`}>
                    {selectedTx.type === 'send' ? <ArrowUpRight size={40} strokeWidth={1} /> : selectedTx.type === 'receive' ? <ArrowDownLeft size={40} strokeWidth={1} /> : <CreditCard size={40} strokeWidth={1} />}
                  </div>
                  <h3 className="text-4xl font-serif italic font-light text-white mb-2 leading-none">₹{selectedTx.amount.toLocaleString()}</h3>
                  <p className="text-zinc-500 text-[10px] uppercase font-black tracking-[0.3em] italic">{selectedTx.status === 'success' ? 'Settlement Finalized' : 'Authorization Required'}</p>
                </div>

                <div className="space-y-6 mb-12 bg-white/5 p-8 rounded-[2rem] border border-white/5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-500 font-black uppercase tracking-widest italic">Verification</span>
                    <span className="font-bold text-success uppercase tracking-widest">Digital Sign: {selectedTx.status}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-500 font-black uppercase tracking-widest italic">Institutional Hash</span>
                    <span className="font-mono text-[9px] text-zinc-300">{selectedTx.referenceId.slice(0, 16)}...</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-500 font-black uppercase tracking-widest italic">Allocation</span>
                    <span className="font-bold text-white uppercase tracking-widest">{selectedTx.category}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-500 font-black uppercase tracking-widest italic">Timeline</span>
                    <span className="font-bold text-white uppercase tracking-widest">{new Date(selectedTx.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-zinc-500 font-black uppercase tracking-widest italic">Counterparty</span>
                    <span className="font-bold text-accent uppercase tracking-widest">{selectedTx.to || selectedTx.from || 'Perfecto Reserve'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center space-x-3 bg-white/5 border border-white/5 py-5 rounded-[2rem] font-black text-[9px] uppercase tracking-widest hover:bg-white/10 transition-all text-zinc-300">
                    <Download size={18} strokeWidth={1.5} />
                    <span>Receipt</span>
                  </button>
                  <button className="flex items-center justify-center space-x-3 bg-white text-black py-5 rounded-[2rem] font-bold text-[9px] uppercase tracking-widest shadow-xl shadow-white/5 hover:bg-zinc-200 transition-all">
                    <Share2 size={18} strokeWidth={2} />
                    <span>Share</span>
                  </button>
                </div>
                
                <button className="w-full mt-8 flex items-center justify-center space-x-2 py-3 text-zinc-700 hover:text-zinc-400 font-black text-[9px] uppercase tracking-[0.4em] transition-colors italic">
                  <FileText size={14} />
                  <span>Dispute Authorization</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
