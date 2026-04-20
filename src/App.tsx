/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNavigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { Analytics } from './pages/Analytics';
import { Profile } from './pages/Profile';
import { PaymentMethods } from './pages/PaymentMethods';
import { AuthScreen } from './pages/Auth';
import { AppLockScreen } from './pages/AppLock';
import { SendMoney } from './pages/SendMoney';
import { Rewards } from './pages/Rewards';
import { Scan } from './pages/Scan';
import { Services } from './pages/Services';
import { AnimatePresence, motion } from 'motion/react';

function AppContent() {
  const { isAuthenticated, isAppLocked, isDarkMode } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [history, setHistory] = useState<string[]>(['dashboard']);

  // Apply dark mode class to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navigate = (page: string) => {
    if (page === 'dashboard' || page === 'transactions' || page === 'rewards' || page === 'profile') {
      setActiveTab(page);
    } else {
      setActiveTab(page);
    }
    setHistory(prev => [...prev, page]);
  };

  const goBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const lastPage = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setActiveTab(lastPage);
    } else {
      setActiveTab('dashboard');
    }
  };

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  if (isAppLocked) {
    return <AppLockScreen />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={navigate} />;
      case 'transactions':
        return <Transactions onBack={goBack} />;
      case 'analytics':
        return <Analytics onBack={goBack} />;
      case 'profile':
        return <Profile onBack={goBack} onNavigate={navigate} />;
      case 'paymentMethods':
        return <PaymentMethods onBack={goBack} />;
      case 'send':
        return <SendMoney onBack={goBack} />;
      case 'rewards':
        return <Rewards onBack={goBack} />;
      case 'scan':
        return <Scan onBack={goBack} />;
      case 'services':
      case 'recharge':
      case 'bills':
        return <Services onBack={goBack} />;
      default:
        return <Dashboard onNavigate={navigate} />;
    }
  };

  const showNav = ['dashboard', 'transactions', 'rewards', 'profile'].includes(activeTab);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 font-sans selection:bg-accent/30">
      <main className="max-w-md mx-auto relative min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
        
        {showNav && (
          <BottomNavigation 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
          />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
