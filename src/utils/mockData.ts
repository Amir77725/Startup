import {
  Opportunity,
  PortfolioInvestment,
  ChartDataPoint,
  BusinessRanking } from
'./types';

export const mockGrowthData: ChartDataPoint[] = [
{ name: 'Jan', value: 120000000 },
{ name: 'Feb', value: 150000000 },
{ name: 'Mar', value: 180000000 },
{ name: 'Apr', value: 220000000 },
{ name: 'May', value: 280000000 },
{ name: 'Jun', value: 350000000 }];


export const mockDistributionData: ChartDataPoint[] = [
{ name: 'Manufacturing', value: 35 },
{ name: 'Retail', value: 25 },
{ name: 'Agriculture', value: 20 },
{ name: 'Service', value: 15 },
{ name: 'Store', value: 5 }];


export const mockPerformanceData: ChartDataPoint[] = [
{ name: 'Tashkent Textiles', expected: 22, actual: 24 },
{ name: 'Samarkand Spice', expected: 18, actual: 18 },
{ name: 'Fergana Auto', expected: 15, actual: 16 },
{ name: 'Silk Road Log.', expected: 28, actual: 12 }];


import { WalletTransaction, ExchangeRate, NewsItem } from './types';

export const mockWalletTransactions: WalletTransaction[] = [
{
  id: 'WTX-001',
  date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  amount: 50000000,
  type: 'Investment',
  status: 'Completed'
},
{
  id: 'WTX-002',
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  amount: 1250000,
  type: 'Profit',
  status: 'Completed'
},
{
  id: 'WTX-003',
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  amount: 100000000,
  type: 'Deposit',
  status: 'Completed'
},
{
  id: 'WTX-004',
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  amount: 5000000,
  type: 'Withdrawal',
  status: 'Completed'
}];


export const mockExchangeRates: ExchangeRate[] = [
{ currency: 'USD', rate: 12650.5, change: 0.15 },
{ currency: 'EUR', rate: 13780.2, change: -0.05 },
{ currency: 'RUB', rate: 138.4, change: 0.2 }];


export const mockNews: NewsItem[] = [
{
  id: 'N-1',
  title: 'Central Bank of Uzbekistan keeps policy rate unchanged at 14%',
  source: 'CBU Press Service',
  time: '2 hours ago'
},
{
  id: 'N-2',
  title: 'SME lending in Uzbekistan grows by 25% in Q1 2026',
  source: 'Financial Times UZ',
  time: '5 hours ago'
},
{
  id: 'N-3',
  title: 'New tax incentives announced for manufacturing businesses',
  source: 'Ministry of Economy',
  time: '1 day ago'
}];


export const mockRankings: BusinessRanking[] = [
{
  id: '1',
  name: 'Tashkent Textiles',
  rating: 4.8,
  returnPercentage: 24,
  status: 'Top',
  revenue: 45000000,
  growth: 15
},
{
  id: '3',
  name: 'AgroTech Bukhara',
  rating: 4.9,
  returnPercentage: 25,
  status: 'Top',
  revenue: 80000000,
  growth: 20
},
{
  id: '2',
  name: 'Samarkand Spice Market',
  rating: 4.5,
  returnPercentage: 18,
  status: 'Rising',
  revenue: 12000000,
  growth: 8
},
{
  id: '10',
  name: 'Tashkent Coffee Roasters',
  rating: 4.8,
  returnPercentage: 19,
  status: 'Rising',
  revenue: 18000000,
  growth: 30
},
{
  id: '7',
  name: 'Silk Road Logistics',
  rating: 4.4,
  returnPercentage: 12,
  status: 'Risk',
  revenue: 150000000,
  growth: -5
},
{
  id: '5',
  name: 'Namangan Tech Hub',
  rating: 4.6,
  returnPercentage: 0,
  status: 'Risk',
  revenue: 0,
  growth: 0
}];


export const mockPortfolioInvestments: PortfolioInvestment[] = [
{
  id: 'INV-001',
  opportunityId: '1',
  businessName: 'Tashkent Textiles',
  businessImage:
  'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80',
  amount: 50000000,
  date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  status: 'Pending',
  expectedProfit: 11000000,
  repaymentDate: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 365
  ).toISOString(),
  contractId: 'DOC-9A8B7C',
  signature: 'John Doe',
  transactions: [
  {
    id: 'TX-001',
    date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    amount: 50000000,
    type: 'Investment',
    status: 'Pending'
  }]

},
{
  id: 'INV-002',
  opportunityId: '2',
  businessName: 'Samarkand Spice Market',
  businessImage:
  'https://images.unsplash.com/photo-1596496181848-3091d4878b24?auto=format&fit=crop&w=800&q=80',
  amount: 25000000,
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(), // 45 days ago
  status: 'Active',
  expectedProfit: 4500000,
  repaymentDate: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 320
  ).toISOString(),
  contractId: 'DOC-1D2E3F',
  signature: 'John Doe',
  transactions: [
  {
    id: 'TX-002',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(),
    amount: 25000000,
    type: 'Investment',
    status: 'Completed'
  },
  {
    id: 'TX-003',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString(),
    amount: 375000,
    type: 'Repayment',
    status: 'Completed'
  }]

},
{
  id: 'INV-003',
  opportunityId: '4',
  businessName: 'Fergana Auto Service',
  businessImage:
  'https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=800&q=80',
  amount: 10000000,
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120).toISOString(),
  status: 'Active',
  expectedProfit: 1500000,
  repaymentDate: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 245
  ).toISOString(),
  contractId: 'DOC-4G5H6I',
  signature: 'John Doe',
  transactions: [
  {
    id: 'TX-004',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120).toISOString(),
    amount: 10000000,
    type: 'Investment',
    status: 'Completed'
  },
  {
    id: 'TX-005',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90).toISOString(),
    amount: 125000,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-006',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
    amount: 125000,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-007',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    amount: 125000,
    type: 'Repayment',
    status: 'Completed'
  }]

},
{
  id: 'INV-004',
  opportunityId: '7',
  businessName: 'Silk Road Logistics',
  businessImage:
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  amount: 100000000,
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 200).toISOString(),
  status: 'At Risk',
  expectedProfit: 28000000,
  repaymentDate: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 165
  ).toISOString(),
  contractId: 'DOC-7J8K9L',
  signature: 'John Doe',
  transactions: [
  {
    id: 'TX-008',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 200).toISOString(),
    amount: 100000000,
    type: 'Investment',
    status: 'Completed'
  },
  {
    id: 'TX-009',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 170).toISOString(),
    amount: 2333333,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-010',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 140).toISOString(),
    amount: 2333333,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-011',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 110).toISOString(),
    amount: 2333333,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-012',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 80).toISOString(),
    amount: 2333333,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-013',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 50).toISOString(),
    amount: 2333333,
    type: 'Repayment',
    status: 'Pending'
  }]

},
{
  id: 'INV-005',
  opportunityId: '5',
  businessName: 'Namangan Tech Hub',
  businessImage:
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  amount: 15000000,
  date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 300).toISOString(),
  status: 'Overdue',
  expectedProfit: 3000000,
  repaymentDate: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 65
  ).toISOString(),
  contractId: 'DOC-0M1N2O',
  signature: 'John Doe',
  transactions: [
  {
    id: 'TX-014',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 300).toISOString(),
    amount: 15000000,
    type: 'Investment',
    status: 'Completed'
  },
  {
    id: 'TX-015',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 270).toISOString(),
    amount: 250000,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-016',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 240).toISOString(),
    amount: 250000,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-017',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 210).toISOString(),
    amount: 250000,
    type: 'Repayment',
    status: 'Completed'
  },
  {
    id: 'TX-018',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 180).toISOString(),
    amount: 250000,
    type: 'Repayment',
    status: 'Failed'
  },
  {
    id: 'TX-019',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 150).toISOString(),
    amount: 250000,
    type: 'Repayment',
    status: 'Failed'
  }]

}];


import { OwnerInvestment, OwnerBusiness } from './types';

export const mockOwnerInvestments: OwnerInvestment[] = [
{
  id: 'OI-001',
  investorName: 'Alisher Usmanov',
  investorAvatar:
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  amountInvested: 50000000,
  returnPercentage: 22,
  remainingDays: 15,
  repaymentDeadline: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 15
  ).toISOString()
},
{
  id: 'OI-002',
  investorName: 'Dilshod Rakhimov',
  investorAvatar:
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  amountInvested: 25000000,
  returnPercentage: 18,
  remainingDays: 45,
  repaymentDeadline: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 45
  ).toISOString()
},
{
  id: 'OI-003',
  investorName: 'Malika Karimova',
  investorAvatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  amountInvested: 100000000,
  returnPercentage: 25,
  remainingDays: 5,
  repaymentDeadline: new Date(
    Date.now() + 1000 * 60 * 60 * 24 * 5
  ).toISOString()
}];


export const mockOwnerBusinesses: OwnerBusiness[] = [
{
  id: 'OB-001',
  name: 'Tashkent Textiles',
  image:
  'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80',
  category: 'Manufacturing',
  status: 'Active',
  profitStatus: 'Growing',
  revenue: 45000000,
  growth: 15
},
{
  id: 'OB-002',
  name: 'Samarkand Spice Market',
  image:
  'https://images.unsplash.com/photo-1596496181848-3091d4878b24?auto=format&fit=crop&w=800&q=80',
  category: 'Retail',
  status: 'Active',
  profitStatus: 'Stable',
  revenue: 12000000,
  growth: 8
},
{
  id: 'OB-003',
  name: 'Namangan Tech Hub',
  image:
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  category: 'Small Business',
  status: 'Active',
  profitStatus: 'Declining',
  revenue: 5000000,
  growth: -5
}];


export const mockOpportunities: Opportunity[] = [
{
  id: '1',
  businessName: 'Tashkent Textiles',
  image:
  'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80',
  category: 'Manufacturing',
  requestedAmount: 150000000,
  shortDescription:
  'Expanding our textile manufacturing facility to meet growing export demands.',
  location: 'Tashkent',
  fundingProgress: 65,
  rating: 4.8,
  daysRemaining: 12,
  expectedReturn: 22,
  monthlyRevenue: 45000000,
  growth: 15,
  riskLevel: 'Low'
},
{
  id: '2',
  businessName: 'Samarkand Spice Market',
  image:
  'https://images.unsplash.com/photo-1596496181848-3091d4878b24?auto=format&fit=crop&w=800&q=80',
  category: 'Retail',
  requestedAmount: 50000000,
  shortDescription:
  'Opening a new premium spice and dried fruits retail location in the tourist center.',
  location: 'Samarkand',
  fundingProgress: 85,
  rating: 4.5,
  daysRemaining: 5,
  expectedReturn: 18,
  monthlyRevenue: 12000000,
  growth: 8,
  riskLevel: 'Medium'
},
{
  id: '3',
  businessName: 'AgroTech Bukhara',
  image:
  'https://images.unsplash.com/photo-1586771107445-d3af286f2d25?auto=format&fit=crop&w=800&q=80',
  category: 'Agriculture',
  requestedAmount: 300000000,
  shortDescription:
  'Implementing smart drip irrigation systems for 50 hectares of cotton fields.',
  location: 'Bukhara',
  fundingProgress: 30,
  rating: 4.9,
  daysRemaining: 25,
  expectedReturn: 25,
  monthlyRevenue: 80000000,
  growth: 20,
  riskLevel: 'Medium'
},
{
  id: '4',
  businessName: 'Fergana Auto Service',
  image:
  'https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=800&q=80',
  category: 'Service',
  requestedAmount: 40000000,
  shortDescription:
  'Upgrading diagnostic equipment and adding two new service bays.',
  location: 'Fergana',
  fundingProgress: 100,
  rating: 4.2,
  daysRemaining: 0,
  expectedReturn: 15,
  monthlyRevenue: 15000000,
  growth: 5,
  riskLevel: 'Low'
},
{
  id: '5',
  businessName: 'Namangan Tech Hub',
  image:
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  category: 'Small Business',
  requestedAmount: 80000000,
  shortDescription:
  'Creating a modern co-working space and IT training center for local youth.',
  location: 'Namangan',
  fundingProgress: 45,
  rating: 4.6,
  daysRemaining: 18,
  expectedReturn: 20,
  monthlyRevenue: 0, // Pre-revenue
  growth: 0,
  riskLevel: 'High'
},
{
  id: '6',
  businessName: 'Andijan Fresh Bakery',
  image:
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  category: 'Store',
  requestedAmount: 25000000,
  shortDescription:
  'Purchasing industrial ovens to increase daily bread production capacity.',
  location: 'Andijan',
  fundingProgress: 90,
  rating: 4.7,
  daysRemaining: 3,
  expectedReturn: 16,
  monthlyRevenue: 8000000,
  growth: 12,
  riskLevel: 'Low'
},
{
  id: '7',
  businessName: 'Silk Road Logistics',
  image:
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  category: 'Medium Business',
  requestedAmount: 500000000,
  shortDescription:
  'Acquiring 3 new heavy-duty trucks for international freight transport.',
  location: 'Tashkent',
  fundingProgress: 20,
  rating: 4.4,
  daysRemaining: 30,
  expectedReturn: 28,
  monthlyRevenue: 150000000,
  growth: 25,
  riskLevel: 'High'
},
{
  id: '8',
  businessName: 'Bukhara Boutique Hotel',
  image:
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
  category: 'Service',
  requestedAmount: 200000000,
  shortDescription:
  'Renovating a historic building into a 15-room boutique hotel.',
  location: 'Bukhara',
  fundingProgress: 55,
  rating: 4.9,
  daysRemaining: 15,
  expectedReturn: 24,
  monthlyRevenue: 35000000,
  growth: 18,
  riskLevel: 'Medium'
},
{
  id: '9',
  businessName: 'Greenhouse Samarkand',
  image:
  'https://images.unsplash.com/photo-1585499624566-a36928424075?auto=format&fit=crop&w=800&q=80',
  category: 'Agriculture',
  requestedAmount: 120000000,
  shortDescription:
  'Building modern climate-controlled greenhouses for year-round tomato production.',
  location: 'Samarkand',
  fundingProgress: 75,
  rating: 4.3,
  daysRemaining: 8,
  expectedReturn: 21,
  monthlyRevenue: 28000000,
  growth: 10,
  riskLevel: 'Medium'
},
{
  id: '10',
  businessName: 'Tashkent Coffee Roasters',
  image:
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
  category: 'Retail',
  requestedAmount: 60000000,
  shortDescription:
  'Importing a commercial coffee roaster to supply local cafes.',
  location: 'Tashkent',
  fundingProgress: 40,
  rating: 4.8,
  daysRemaining: 21,
  expectedReturn: 19,
  monthlyRevenue: 18000000,
  growth: 30,
  riskLevel: 'Low'
},
{
  id: '11',
  businessName: 'Fergana Furniture',
  image:
  'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
  category: 'Manufacturing',
  requestedAmount: 90000000,
  shortDescription: 'Expanding production line for custom wooden furniture.',
  location: 'Fergana',
  fundingProgress: 15,
  rating: 4.1,
  daysRemaining: 28,
  expectedReturn: 17,
  monthlyRevenue: 22000000,
  growth: 7,
  riskLevel: 'Medium'
},
{
  id: '12',
  businessName: 'Namangan Dairy',
  image:
  'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=80',
  category: 'Manufacturing',
  requestedAmount: 180000000,
  shortDescription:
  'Upgrading pasteurization and packaging equipment for local dairy products.',
  location: 'Namangan',
  fundingProgress: 82,
  rating: 4.5,
  daysRemaining: 6,
  expectedReturn: 20,
  monthlyRevenue: 55000000,
  growth: 14,
  riskLevel: 'Low'
}];