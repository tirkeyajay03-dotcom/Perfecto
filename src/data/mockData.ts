import { User, Transaction, Bill, BankAccount } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Ajay Tirkey',
  email: 'tirkeyajay03@gmail.com',
  phone: '+91 9876543210',
  username: 'ajay_perfecto',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ajay',
  balances: {
    INR: 24500.50,
    USD: 150.00,
    EUR: 45.00,
    GBP: 12.50
  },
  referralCode: 'PERF9876',
  rewardPoints: 1250
};

export const transactions: Transaction[] = [
  {
    id: 't1',
    type: 'send',
    title: 'Sent to Rahul',
    description: 'Dinner contribution',
    amount: 500,
    currency: 'INR',
    date: '2024-04-19T20:30:00Z',
    status: 'success',
    category: 'Food',
    to: 'rahul_pay',
    referenceId: 'REF123456789'
  },
  {
    id: 't2',
    type: 'recharge',
    title: 'Airtel Recharge',
    description: 'Prepaid 1.5GB/day plan',
    amount: 299,
    currency: 'INR',
    date: '2024-04-18T10:15:00Z',
    status: 'success',
    category: 'Utilities',
    referenceId: 'REF987654321'
  },
  {
    id: 't3',
    type: 'receive',
    title: 'Received from Sneha',
    description: 'Rent share',
    amount: 8000,
    currency: 'INR',
    date: '2024-04-15T09:00:00Z',
    status: 'success',
    category: 'Travel',
    from: 'sneha_office',
    referenceId: 'REF456456456'
  },
  {
    id: 't4',
    type: 'bill',
    title: 'Electricity Bill',
    description: 'March 2024 consumption',
    amount: 1450,
    currency: 'INR',
    date: '2024-04-10T14:20:00Z',
    status: 'success',
    category: 'Utilities',
    referenceId: 'REF789789789'
  },
  {
    id: 't5',
    type: 'subscription',
    title: 'Netflix',
    description: 'Premium Ultra HD',
    amount: 649,
    currency: 'INR',
    date: '2024-04-05T00:05:00Z',
    status: 'success',
    category: 'Entertainment',
    referenceId: 'REF111222333'
  }
];

export const bills: Bill[] = [
  {
    id: 'b1',
    type: 'electricity',
    title: 'Bescom Electricity',
    amount: 1240,
    dueDate: '2024-05-05',
    status: 'due'
  },
  {
    id: 'b2',
    type: 'wifi',
    title: 'JioFiber Broadband',
    amount: 999,
    dueDate: '2024-05-10',
    status: 'due'
  },
  {
    id: 'b3',
    type: 'gas',
    title: 'Indane Gas',
    amount: 1050,
    dueDate: '2024-04-25',
    status: 'overdue'
  }
];

export const bankAccounts: BankAccount[] = [
  {
    id: 'ba1',
    bankName: 'HDFC Bank',
    accountNumber: 'XXXX XXXX 1234',
    ifsc: 'HDFC0001234',
    type: 'savings',
    isPrimary: true
  },
  {
    id: 'ba2',
    bankName: 'ICICI Bank',
    accountNumber: 'XXXX XXXX 5678',
    ifsc: 'ICIC0005678',
    type: 'savings',
    isPrimary: false
  }
];

export const paymentMethods: import('../types').PaymentMethod[] = [
  {
    id: 'pm1',
    type: 'credit_card',
    title: 'HDFC Bank Platinum',
    subtitle: '**** 4421',
    isPrimary: true,
    cardDetails: {
      number: '4421',
      expiry: '09/28',
      holderName: 'Ajay Tirkey',
      network: 'visa'
    }
  },
  {
    id: 'pm2',
    type: 'debit_card',
    title: 'ICICI Coral Debit',
    subtitle: '**** 8890',
    isPrimary: false,
    cardDetails: {
      number: '8890',
      expiry: '12/26',
      holderName: 'Ajay Tirkey',
      network: 'mastercard'
    }
  },
  {
    id: 'pm3',
    type: 'upi',
    title: 'Primary UPI',
    subtitle: 'ajay@okaxis',
    isPrimary: true,
    upiId: 'ajay@okaxis'
  },
  {
    id: 'pm4',
    type: 'phone',
    title: 'Linked Mobile',
    subtitle: '+91 98765 43210',
    isPrimary: true,
    phoneNumber: '+91 9876543210'
  }
];
