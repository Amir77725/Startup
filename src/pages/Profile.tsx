import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Shield,
  Bell,
  Wallet,
  TrendingUp,
  Camera,
  CheckCircle2,
  Smartphone,
  Mail,
  MapPin,
  Lock,
  Key,
  MonitorSmartphone,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Minus,
  Newspaper,
  Landmark } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useRole } from '../contexts/RoleContext';
import {
  mockWalletTransactions,
  mockExchangeRates,
  mockNews } from
'../utils/mockData';
type Tab = 'account' | 'security' | 'notifications' | 'wallet' | 'market';
export function Profile() {
  const { t } = useLanguage();
  const { role } = useRole();
  const [activeTab, setActiveTab] = useState<Tab>('account');
  const tabs: {
    id: Tab;
    label: string;
    icon: React.ReactNode;
  }[] = [
  {
    id: 'account',
    label: t('profile.tab.account'),
    icon: <User className="w-5 h-5" />
  },
  {
    id: 'security',
    label: t('profile.tab.security'),
    icon: <Shield className="w-5 h-5" />
  },
  {
    id: 'notifications',
    label: t('profile.tab.notifications'),
    icon: <Bell className="w-5 h-5" />
  },
  {
    id: 'wallet',
    label: t('profile.tab.wallet'),
    icon: <Wallet className="w-5 h-5" />
  },
  {
    id: 'market',
    label: t('profile.tab.market'),
    icon: <TrendingUp className="w-5 h-5" />
  }];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ', {
      style: 'currency',
      currency: 'UZS',
      maximumFractionDigits: 0
    }).format(amount);
  };
  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return (
          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            className="space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20">
              <h3 className="text-lg font-semibold text-tez-slate mb-6">
                {t('profile.personal_info')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-tez-gray">
                    {t('profile.name')}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tez-gray" />
                    <input
                      type="text"
                      defaultValue="Alisher Rustamov"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-tez-gray/30 focus:outline-none focus:border-tez-emerald focus:ring-1 focus:ring-tez-emerald transition-colors" />
                    
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-tez-gray">
                    {t('profile.email')}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tez-gray" />
                    <input
                      type="email"
                      defaultValue="alisher.r@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-tez-gray/30 focus:outline-none focus:border-tez-emerald focus:ring-1 focus:ring-tez-emerald transition-colors" />
                    
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-tez-gray">
                    {t('profile.phone')}
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tez-gray" />
                    <input
                      type="tel"
                      defaultValue="+998 90 123 45 67"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-tez-gray/30 focus:outline-none focus:border-tez-emerald focus:ring-1 focus:ring-tez-emerald transition-colors" />
                    
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-tez-gray">
                    {t('profile.location')}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tez-gray" />
                    <input
                      type="text"
                      defaultValue="Tashkent, Uzbekistan"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-tez-gray/30 focus:outline-none focus:border-tez-emerald focus:ring-1 focus:ring-tez-emerald transition-colors" />
                    
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button className="px-6 py-2.5 bg-tez-emerald text-white font-medium rounded-xl hover:bg-emerald-600 transition-colors">
                  {t('profile.save')}
                </button>
              </div>
            </div>
          </motion.div>);

      case 'security':
        return (
          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            className="space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20">
              <h3 className="text-lg font-semibold text-tez-slate mb-6">
                {t('profile.security.title')}
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-tez-light flex items-center justify-center text-tez-slate">
                      <Key className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-tez-slate">
                        {t('profile.security.password')}
                      </h4>
                      <p className="text-sm text-tez-gray">
                        Last changed 3 months ago
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-tez-slate border border-tez-gray/30 rounded-lg hover:bg-tez-light transition-colors">
                    Update
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-tez-emerald">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-tez-slate">
                        {t('profile.security.2fa')}
                      </h4>
                      <p className="text-sm text-tez-gray">
                        {t('profile.security.2fa_desc')}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked />
                    
                    <div className="w-11 h-6 bg-tez-gray/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tez-emerald"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-tez-light flex items-center justify-center text-tez-slate">
                      <MonitorSmartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-tez-slate">
                        {t('profile.security.sessions')}
                      </h4>
                      <p className="text-sm text-tez-gray">
                        {t('profile.security.sessions_desc')}
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-tez-slate border border-tez-gray/30 rounded-lg hover:bg-tez-light transition-colors">
                    Manage
                  </button>
                </div>
              </div>
            </div>
          </motion.div>);

      case 'notifications':
        return (
          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            className="space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20">
              <h3 className="text-lg font-semibold text-tez-slate mb-6">
                {t('profile.notifications.title')}
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-tez-light flex items-center justify-center text-tez-slate">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-tez-slate">
                        {t('profile.notifications.email')}
                      </h4>
                      <p className="text-sm text-tez-gray">
                        {t('profile.notifications.email_desc')}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked />
                    
                    <div className="w-11 h-6 bg-tez-gray/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tez-emerald"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-tez-light flex items-center justify-center text-tez-slate">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-tez-slate">
                        {t('profile.notifications.push')}
                      </h4>
                      <p className="text-sm text-tez-gray">
                        {t('profile.notifications.push_desc')}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked />
                    
                    <div className="w-11 h-6 bg-tez-gray/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tez-emerald"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/20">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-tez-light flex items-center justify-center text-tez-slate">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-tez-slate">
                        {t('profile.notifications.sms')}
                      </h4>
                      <p className="text-sm text-tez-gray">
                        {t('profile.notifications.sms_desc')}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-tez-gray/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tez-emerald"></div>
                  </label>
                </div>
              </div>
            </div>
          </motion.div>);

      case 'wallet':
        return (
          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            className="space-y-6">
            
            {/* Balance Card */}
            <div className="bg-tez-slate text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
              <div className="relative z-10">
                <p className="text-tez-gray/80 font-medium mb-2">
                  {t('profile.wallet.balance')}
                </p>
                <h2 className="text-4xl font-bold mb-8">
                  {formatCurrency(125000000)}
                </h2>
                <div className="flex gap-4">
                  <button className="flex-1 bg-tez-emerald hover:bg-emerald-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors">
                    <Plus className="w-5 h-5" />
                    {t('profile.wallet.topup')}
                  </button>
                  <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors">
                    <Minus className="w-5 h-5" />
                    {t('profile.wallet.withdraw')}
                  </button>
                </div>
              </div>
            </div>

            {/* Transaction History */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20">
              <h3 className="text-lg font-semibold text-tez-slate mb-6">
                {t('profile.wallet.history')}
              </h3>
              <div className="space-y-4">
                {mockWalletTransactions.map((tx) =>
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 rounded-xl border border-tez-gray/10 hover:bg-tez-light/50 transition-colors">
                  
                    <div className="flex items-center gap-4">
                      <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'Deposit' || tx.type === 'Profit' ? 'bg-emerald-50 text-tez-emerald' : tx.type === 'Withdrawal' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                      
                        {tx.type === 'Deposit' || tx.type === 'Profit' ?
                      <ArrowDownRight className="w-5 h-5" /> :
                      tx.type === 'Withdrawal' ?
                      <ArrowUpRight className="w-5 h-5" /> :

                      <TrendingUp className="w-5 h-5" />
                      }
                      </div>
                      <div>
                        <h4 className="font-medium text-tez-slate">
                          {tx.type === 'Deposit' ?
                        t('profile.wallet.tx.deposit') :
                        tx.type === 'Withdrawal' ?
                        t('profile.wallet.tx.withdrawal') :
                        tx.type === 'Investment' ?
                        t('profile.wallet.tx.investment') :
                        t('profile.wallet.tx.profit')}
                        </h4>
                        <p className="text-sm text-tez-gray">
                          {new Date(tx.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div
                    className={`font-semibold ${tx.type === 'Deposit' || tx.type === 'Profit' ? 'text-tez-emerald' : 'text-tez-slate'}`}>
                    
                      {tx.type === 'Deposit' || tx.type === 'Profit' ?
                    '+' :
                    '-'}
                      {formatCurrency(tx.amount)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>);

      case 'market':
        return (
          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Exchange Rates */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20">
                <div className="flex items-center gap-2 mb-6">
                  <Landmark className="w-5 h-5 text-tez-slate" />
                  <h3 className="text-lg font-semibold text-tez-slate">
                    {t('profile.market.rates')}
                  </h3>
                </div>
                <div className="space-y-4">
                  {mockExchangeRates.map((rate) =>
                  <div
                    key={rate.currency}
                    className="flex items-center justify-between p-3 rounded-xl bg-tez-light">
                    
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-tez-slate text-sm shadow-sm">
                          {rate.currency === 'USD' ?
                        '$' :
                        rate.currency === 'EUR' ?
                        '€' :
                        '₽'}
                        </div>
                        <span className="font-medium text-tez-slate">
                          1 {rate.currency}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-tez-slate">
                          {rate.rate.toLocaleString('uz-UZ')} UZS
                        </div>
                        <div
                        className={`text-xs flex items-center justify-end gap-1 ${rate.change > 0 ? 'text-tez-emerald' : 'text-red-500'}`}>
                        
                          {rate.change > 0 ?
                        <TrendingUp className="w-3 h-3" /> :

                        <TrendingUp className="w-3 h-3 rotate-180" />
                        }
                          {Math.abs(rate.change)}%
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Interest Rate */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20 flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                  <Landmark className="w-5 h-5 text-tez-slate" />
                  <h3 className="text-lg font-semibold text-tez-slate">
                    {t('profile.market.interest')}
                  </h3>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-32 h-32 rounded-full border-4 border-tez-emerald/20 flex items-center justify-center mb-4 relative">
                    <div className="absolute inset-0 rounded-full border-4 border-tez-emerald border-t-transparent -rotate-45"></div>
                    <span className="text-3xl font-bold text-tez-slate">
                      {t('profile.market.interest_rate')}
                    </span>
                  </div>
                  <p className="text-tez-gray text-center text-sm">
                    Central Bank of Uzbekistan
                    <br />
                    Policy Rate
                  </p>
                </div>
              </div>
            </div>

            {/* Financial News */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20">
              <div className="flex items-center gap-2 mb-6">
                <Newspaper className="w-5 h-5 text-tez-slate" />
                <h3 className="text-lg font-semibold text-tez-slate">
                  {t('profile.market.news')}
                </h3>
              </div>
              <div className="space-y-4">
                {mockNews.map((news) =>
                <div
                  key={news.id}
                  className="group p-4 rounded-xl border border-tez-gray/10 hover:border-tez-emerald/30 hover:bg-emerald-50/30 transition-all cursor-pointer">
                  
                    <h4 className="font-medium text-tez-slate group-hover:text-tez-emerald transition-colors mb-2">
                      {news.title}
                    </h4>
                    <div className="flex items-center justify-between text-sm text-tez-gray">
                      <span>{news.source}</span>
                      <span>{news.time}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>);

    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-tez-slate">
          {t('profile.title')}
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          {/* Profile Summary Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-gray/20 mb-6 text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-tez-light overflow-hidden border-4 border-white shadow-md mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
                  alt="Profile"
                  className="w-full h-full object-cover" />
                
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-tez-slate text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors shadow-sm">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-lg font-bold text-tez-slate">
              Alisher Rustamov
            </h2>
            <div className="flex items-center justify-center gap-1 text-tez-emerald mt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-medium">
                {t('profile.verified')}
              </span>
            </div>
            <div className="mt-4 inline-block px-3 py-1 bg-tez-light text-tez-slate text-xs font-medium rounded-full">
              {role === 'Investor' ?
              t('nav.role.investor') :
              t('nav.role.business')}
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="space-y-1">
            {tabs.map((tab) =>
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-tez-slate text-white shadow-md' : 'text-tez-gray hover:bg-tez-light hover:text-tez-slate'}`}>
              
                {tab.icon}
                {tab.label}
              </button>
            )}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">{renderTabContent()}</AnimatePresence>
        </div>
      </div>
    </div>);

}