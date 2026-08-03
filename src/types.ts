export type TabType = 'home' | 'transactions' | 'analytics' | 'profile' | 'new-transaction';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: 'expense' | 'income';
  category: 'Housing' | 'Groceries' | 'Entertainment' | 'Coffee' | 'Salary' | 'Dividend' | 'Utilities' | 'Dining' | 'Shopping' | 'Healthcare' | 'Other';
  paymentMode: 'Bank Transfer' | 'Credit/Debit Card' | 'Cash';
  dateGroup: 'Today' | 'Yesterday' | 'Oct 24, 2023' | 'Older';
  rawDate: string;
  institution: string;
  time: string;
  note?: string;
  icon: string;
  isCustom?: boolean;
}

export interface AssetAccount {
  id: string;
  name: string;
  category: 'Brokerage' | 'Real Estate' | 'Cash & EQ';
  amount: number;
}

export interface LiabilityLoan {
  id: string;
  name: string;
  category: 'Mortgage' | 'Auto Loan' | 'Credit Cards';
  amount: number;
}

export interface MarketInsight {
  id: string;
  title: string;
  description: string;
  actionText: string;
  imageUrl: string;
  imageAlt: string;
  analysisTitle: string;
  analysisDetails: string[];
}
