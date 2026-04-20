import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Transaction, Bill, BankAccount, AppState, Currency, PaymentMethod } from '../types';
import { 
  currentUser as mockUser, 
  transactions as mockTransactions, 
  bills as mockBills, 
  bankAccounts as mockBankAccounts,
  paymentMethods as mockPaymentMethods 
} from '../data/mockData';

interface AppContextType extends AppState {
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  updateBalance: (currency: Currency, amount: number) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  toggleDarkMode: () => void;
  setLockState: (isLocked: boolean) => void;
  addPaymentMethod: (pm: Omit<PaymentMethod, 'id'>) => void;
  removePaymentMethod: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('perfecto_state');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      user: mockUser,
      isAuthenticated: false,
      transactions: mockTransactions,
      bills: mockBills,
      bankAccounts: mockBankAccounts,
      paymentMethods: mockPaymentMethods,
      isDarkMode: false,
      isAppLocked: true,
      pin: '1234'
    };
  });

  useEffect(() => {
    localStorage.setItem('perfecto_state', JSON.stringify(state));
  }, [state]);

  const login = async (phone: string, otp: string) => {
    // Basic simulation
    if (otp === '1234') {
      setState(prev => ({ ...prev, isAuthenticated: true, isAppLocked: false }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setState(prev => ({ ...prev, isAuthenticated: false, isAppLocked: true }));
  };

  const updateBalance = (currency: Currency, amount: number) => {
    if (!state.user) return;
    setState(prev => ({
      ...prev,
      user: prev.user ? {
        ...prev.user,
        balances: {
          ...prev.user.balances,
          [currency]: prev.user.balances[currency] + amount
        }
      } : null
    }));
  };

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: `t${Date.now()}`,
      date: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      transactions: [newTransaction, ...prev.transactions]
    }));
    
    // Update balance
    const amountChange = transactionData.type === 'receive' || transactionData.type === 'add_money' || transactionData.type === 'reward' 
      ? transactionData.amount 
      : -transactionData.amount;
    
    updateBalance(transactionData.currency, amountChange);
  };

  const toggleDarkMode = () => {
    setState(prev => ({ ...prev, isDarkMode: !prev.isDarkMode }));
  };

  const setLockState = (isLocked: boolean) => {
    setState(prev => ({ ...prev, isAppLocked: isLocked }));
  };

  const addPaymentMethod = (pmData: Omit<PaymentMethod, 'id'>) => {
    const newPm: PaymentMethod = {
      ...pmData,
      id: `pm${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      paymentMethods: [...prev.paymentMethods, newPm]
    }));
  };

  const removePaymentMethod = (id: string) => {
    setState(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.filter(pm => pm.id !== id)
    }));
  };

  return (
    <AppContext.Provider value={{
      ...state,
      login,
      logout,
      updateBalance,
      addTransaction,
      toggleDarkMode,
      setLockState,
      addPaymentMethod,
      removePaymentMethod
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
