import { Transaction, AssetAccount, LiabilityLoan, MarketInsight } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Premium Groceries',
    amount: 84.50,
    type: 'expense',
    category: 'Groceries',
    paymentMode: 'Credit/Debit Card',
    dateGroup: 'Today',
    rawDate: '2024-06-25',
    institution: 'Visa •••• 8812',
    time: '09:41 AM',
    icon: 'shopping_bag'
  },
  {
    id: 'tx-2',
    title: 'Artisan Coffee Roasters',
    amount: 12.00,
    type: 'expense',
    category: 'Coffee',
    paymentMode: 'Cash',
    dateGroup: 'Today',
    rawDate: '2024-06-25',
    institution: 'Cash',
    time: '08:15 AM',
    icon: 'coffee'
  },
  {
    id: 'tx-3',
    title: 'Dividend Payout - VTI',
    amount: 46.00,
    type: 'income',
    category: 'Dividend',
    paymentMode: 'Bank Transfer',
    dateGroup: 'Today',
    rawDate: '2024-06-25',
    institution: 'Clarity Brokerage',
    time: '07:00 AM',
    icon: 'payments'
  },
  {
    id: 'tx-4',
    title: 'Monthly Salary Deposit',
    amount: 2850.00,
    type: 'income',
    category: 'Salary',
    paymentMode: 'Bank Transfer',
    dateGroup: 'Yesterday',
    rawDate: '2024-06-24',
    institution: 'Direct Deposit • TechCorp',
    time: '04:30 PM',
    icon: 'account_balance'
  },
  {
    id: 'tx-5',
    title: 'Utility Bill: Edison Power',
    amount: 400.00,
    type: 'expense',
    category: 'Utilities',
    paymentMode: 'Bank Transfer',
    dateGroup: 'Yesterday',
    rawDate: '2024-06-24',
    institution: 'ACH Transfer',
    time: '10:12 AM',
    icon: 'electric_bolt'
  },
  {
    id: 'tx-6',
    title: 'The Green Bistro',
    amount: 52.18,
    type: 'expense',
    category: 'Dining',
    paymentMode: 'Credit/Debit Card',
    dateGroup: 'Oct 24, 2023',
    rawDate: '2023-10-24',
    institution: 'Visa •••• 8812',
    time: '08:45 PM',
    icon: 'restaurant'
  },
  {
    id: 'tx-7',
    title: 'North Hills Mortgage Payment',
    amount: 1926.00,
    type: 'expense',
    category: 'Housing',
    paymentMode: 'Bank Transfer',
    dateGroup: 'Older',
    rawDate: '2024-06-01',
    institution: 'Clarity Checking',
    time: '06:00 AM',
    icon: 'home'
  },
  {
    id: 'tx-8',
    title: 'Symphony Hall Tickets',
    amount: 642.00,
    type: 'expense',
    category: 'Entertainment',
    paymentMode: 'Credit/Debit Card',
    dateGroup: 'Older',
    rawDate: '2024-06-12',
    institution: 'Amex Platinum',
    time: '02:15 PM',
    icon: 'theater_comedy'
  }
];

export const ASSET_ACCOUNTS: AssetAccount[] = [
  {
    id: 'asset-1',
    name: 'Brokerage',
    category: 'Brokerage',
    amount: 842000.00
  },
  {
    id: 'asset-2',
    name: 'Real Estate',
    category: 'Real Estate',
    amount: 450000.00
  },
  {
    id: 'asset-3',
    name: 'Cash & EQ',
    category: 'Cash & EQ',
    amount: 130910.00
  }
];

export const LIABILITY_LOANS: LiabilityLoan[] = [
  {
    id: 'liab-1',
    name: 'Mortgage',
    category: 'Mortgage',
    amount: 162000.00
  },
  {
    id: 'liab-2',
    name: 'Auto Loan',
    category: 'Auto Loan',
    amount: 12407.58
  },
  {
    id: 'liab-3',
    name: 'Credit Cards',
    category: 'Credit Cards',
    amount: 0.00
  }
];

export const MARKET_INSIGHTS: MarketInsight[] = [
  {
    id: 'insight-1',
    title: 'Real Estate Appreciation',
    description: 'Your property in North Hills has seen a 5.2% value increase this quarter based on local comps.',
    actionText: 'View analysis',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5k93Hvk35FZwBZOCdp3luSEb51UlV2T1kaa-7hx0XjWCScrfbCrE66GqTtSNsddUiNXrhTkL3BbdsKXMVjPVhk2HbIE1UfyPN9SxSVNHvuV1DUoIh2gyC_wHZYY-Xe7ZC8lDRfLihHrXNJBlxupnLaMTJjn_elFW3rgtZWVb-3uoTIn2cUDH7w300FG2ELJMsK_s-eCBK25YwvxjE2PtBlNGkWVVl5_ux_l7NuJ-Aoniz4XawJJ22hA',
    imageAlt: 'High-resolution trading terminal and market tickers',
    analysisTitle: 'North Hills Property Valuation Deep Dive',
    analysisDetails: [
      'Current estimated valuation: $450,000 (+5.2% vs Q1 2024)',
      'Comparable neighborhood transactions average $485/sq. ft.',
      'Loan-to-Value (LTV) ratio improved to 36.0% with mortgage balance at $162,000.',
      'Recommendation: Hold asset; potential equity refinancing opportunity available at 5.4% APR.'
    ]
  },
  {
    id: 'insight-2',
    title: 'Portfolio Optimization',
    description: 'Rebalancing your tech holdings could reduce volatility by 12% while maintaining projected returns.',
    actionText: 'See suggestions',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJiA6GSQqOXtA_dPrKtTy1vuQDr4hfZcT8ROnI4RQhhPHk1v2oaV_U6XZ9EWL1MZyxsD01PFAUzW__FK4B7fO-tOvcqvmFSIKbmnO0_e9DRqrOU4Ptc8cKOk_X2nmtjr0dUD3YxV-gdSfETdfRgOyjtojQn4bbkRvd5u965AhRi0JU3mtBF4VVmF3PZ5zffA74NBgsoFyzOxpJi-4hrPjKJgaZGzrBHBIaURZr6Nl5yHlI9-Wx_QPbzg',
    imageAlt: 'Minimalist financial growth chart art style',
    analysisTitle: 'Technology Weighting & Rebalancing Proposal',
    analysisDetails: [
      'Current Tech allocation in Brokerage account: 42% ($353,640)',
      'Recommended target allocation: 30% Tech / 15% Healthcare / 55% Broad-market Index',
      'Projected sharpe ratio improvement: 1.32 -> 1.51',
      'Tax-loss harvesting buffer available: $8,400 in offsettable short-term gains.'
    ]
  }
];

export const PROFILE_HEADSHOT_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH__7YJULnW0kSJf2WwqyBsLU9uUFp1532v0_sUg7sn8J027gweAdNaxJ5jHqrdw69z5CokpkiFOlSsNoHbRbOz81oQK-LvSr4McXesE7hnrKrnOTLXobHuybRP_AQ78x68aNZRvVJFCyjoeGJMU-t_6OA4iflm81uN5HVkcMlBGqXILwKgBB0R-cT53Vml_-78D-JFpAp05FbYpmHo9jlRuPSAVjZuv6xFrUNL9sTfZFW_KZReKtmOA';

export const ANALYTICS_TIP_IMAGE_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7rYabnqJ2rawkPpe08k5yEDXUNT_9Cf8GbvpKkimB0fGRkU9SG5MIUXmZ_q-kz8fodzW639P-mC13qpS-YAjp636_fBMo4iT8aV0BFurDKcXQQHrd7JwgWGSFMYj8pf3_Wk31gPn8M7ZUBpqNPU5S8dXgyiDG6z9eHOfhou57PSqmoNquD0sQ1g6dRZO9cUXDTN-O9SeF9gIsQ_dz3uXVNqmkMRiVa-GcpIIFjf_ysud3dS03Wn59Gw';
