export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  username: string;
  avatar?: string;
  balances: Record<Currency, number>;
  referralCode: string;
  rewardPoints: number;
}

export type TransactionType = 'send' | 'receive' | 'recharge' | 'bill' | 'add_money' | 'withdraw' | 'subscription' | 'reward';
export type TransactionStatus = 'success' | 'pending' | 'failed';
export type Category = 'Transfer' | 'Utilities' | 'Food' | 'Shopping' | 'Entertainment' | 'Travel' | 'Health' | 'Salary' | 'Others';

export interface Transaction {
  id: string;
  type: TransactionType;
  title: string;
  description: string;
  amount: number;
  currency: Currency;
  date: string;
  status: TransactionStatus;
  category: Category;
  to?: string;
  from?: string;
  referenceId: string;
}

export interface Bill {
  id: string;
  type: 'electricity' | 'water' | 'gas' | 'wifi' | 'loan' | 'fastag';
  title: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'due' | 'overdue';
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  type: 'savings' | 'current';
  isPrimary: boolean;
}

export type PaymentMethodType = 'credit_card' | 'debit_card' | 'upi' | 'phone';

export interface CardDetails {
  number: string;
  expiry: string;
  holderName: string;
  network: 'visa' | 'mastercard' | 'amex' | 'rupay';
}

export interface PaymentMethod {
  id: string;
  type: PaymentMethodType;
  title: string;
  subtitle: string;
  isPrimary: boolean;
  cardDetails?: CardDetails;
  upiId?: string;
  phoneNumber?: string;
}

export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  transactions: Transaction[];
  bills: Bill[];
  bankAccounts: BankAccount[];
  paymentMethods: PaymentMethod[];
  isDarkMode: boolean;
  isAppLocked: boolean;
  pin: string | null;
}
