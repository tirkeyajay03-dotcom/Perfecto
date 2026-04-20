import React from 'react';
import { motion } from 'motion/react';
import { Home, ArrowLeftRight, CreditCard, Gift, User, Scan } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNavigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'transactions', icon: ArrowLeftRight, label: 'History' },
    { id: 'scan', icon: Scan, label: 'Scan', isCenter: true },
    { id: 'rewards', icon: Gift, label: 'Rewards' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-8 pt-2 pointer-events-none">
      <div className="max-w-md mx-auto h-20 bg-[#0F0F0F] rounded-[2.5rem] border border-white/5 flex items-center justify-around px-2 pointer-events-auto shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-visible">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          if (tab.isCenter) {
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center justify-center -top-6 group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 ${isActive ? 'bg-white scale-110' : 'bg-accent group-hover:scale-105'}`}>
                  <Icon className={`w-7 h-7 ${isActive ? 'text-black' : 'text-white'}`} />
                </div>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center justify-center space-y-1 relative group w-14 h-14"
            >
              <div className={`transition-all duration-300 p-2.5 rounded-xl ${isActive ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}>
                <Icon className="w-6 h-6" strokeWidth={isActive ? 2 : 1.5} />
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
