export type Language = 'UZ' | 'EN' | 'RU';
export type Role = 'Investor' | 'Business Owner';

export type Category =
'Small Business' |
'Medium Business' |
'Store' |
'Retail' |
'Manufacturing' |
'Agriculture' |
'Service';

export type City =
'Tashkent' |
'Samarkand' |
'Bukhara' |
'Andijan' |
'Namangan' |
'Fergana';

export interface Opportunity {
  id: string;
  businessName: string;
  image: string;
  category: Category;
  requestedAmount: number; // in UZS
  shortDescription: string;
  location: City;
  fundingProgress: number; // 0-100
  rating: number; // 1-5
  daysRemaining: number;
  expectedReturn: number; // percentage
  monthlyRevenue: number; // in UZS
  growth: number; // percentage
  riskLevel: 'Low' | 'Medium' | 'High';
}

export type InvestmentStatus = 'Active' | 'Pending' | 'At Risk' | 'Overdue';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'Investment' | 'Repayment' | 'Fee';
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface PortfolioInvestment {
  id: string;
  opportunityId: string;
  businessName: string;
  businessImage: string;
  amount: number; // in UZS
  date: string; // ISO string
  status: InvestmentStatus;
  expectedProfit: number; // in UZS
  repaymentDate: string; // ISO string
  transactions: Transaction[];
  contractId: string;
  signature: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

export interface BusinessRanking {
  id: string;
  name: string;
  rating: number;
  returnPercentage: number;
  status: 'Top' | 'Rising' | 'Risk';
  revenue: number;
  growth: number;
}

export interface WalletTransaction {
  id: string;
  date: string;
  amount: number;
  type: 'Deposit' | 'Withdrawal' | 'Investment' | 'Profit';
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface ExchangeRate {
  currency: string;
  rate: number;
  change: number; // percentage change
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
}

export interface OwnerInvestment {
  id: string;
  investorName: string;
  investorAvatar: string;
  amountInvested: number;
  returnPercentage: number;
  remainingDays: number;
  repaymentDeadline: string;
}

export interface OwnerBusiness {
  id: string;
  name: string;
  image: string;
  category: Category;
  status: 'Active' | 'Pending' | 'Closed';
  profitStatus: 'Growing' | 'Stable' | 'Declining';
  revenue: number;
  growth: number;
}