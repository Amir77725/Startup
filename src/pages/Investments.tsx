import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { mockPortfolioInvestments, mockOpportunities } from '../utils/mockData';
import { PortfolioInvestment } from '../utils/types';
import { InvestmentDetailModal } from '../components/InvestmentDetailModal';
import { useRole } from '../contexts/RoleContext';
import { OwnerInvestments } from './OwnerInvestments';
import {
  AlertCircle,
  TrendingUp,
  Wallet,
  Clock,
  CheckCircle2,
  X } from
'lucide-react';
export function Investments() {
  const { t } = useLanguage();
  const { role } = useRole();
  const [selectedInvestment, setSelectedInvestment] =
  useState<PortfolioInvestment | null>(null);
  if (role === 'Business Owner') {
    return <OwnerInvestments />;
  }
  const [investments, setInvestments] = useState(mockPortfolioInvestments);
  const [cancelConfirmId, setCancelConfirmId] = useState<string | null>(null);
  const formatAmount = (val: number) =>
  new Intl.NumberFormat('uz-UZ').format(val);
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString();
  // KPIs
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const activeCount = investments.filter(
    (inv) => inv.status === 'Active'
  ).length;
  const completedCount = investments.filter(
    (inv) =>
    inv.status === 'Completed' ||
    inv.transactions.every(
      (tx) => tx.status === 'Completed' && tx.type === 'Repayment'
    )
  ).length; // Simplified for mock
  const pendingRepayments = investments.filter(
    (inv) => inv.status === 'Pending' || inv.status === 'Active'
  ).length;
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'At Risk':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Overdue':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };
  const getStatusText = (status: string) => {
    switch (status) {
      case 'Active':
        return t('portfolio.status.active');
      case 'Pending':
        return t('portfolio.status.pending');
      case 'At Risk':
        return t('portfolio.status.at_risk');
      case 'Overdue':
        return t('portfolio.status.overdue');
      default:
        return status;
    }
  };
  const isCancellable = (dateStr: string) => {
    const invDate = new Date(dateStr).getTime();
    const now = Date.now();
    const hours24 = 24 * 60 * 60 * 1000;
    return now - invDate < hours24;
  };
  const handleCancel = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setInvestments(investments.filter((inv) => inv.id !== id));
    setCancelConfirmId(null);
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-tez-slate">
          {t('portfolio.title')}
        </h1>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white p-6 rounded-2xl border border-tez-gray/10 shadow-sm">
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Wallet className="w-5 h-5 text-tez-emerald" />
            </div>
            <h3 className="text-sm font-medium text-tez-gray">
              {t('portfolio.kpi.total')}
            </h3>
          </div>
          <p className="text-2xl font-bold text-tez-slate">
            {formatAmount(totalInvested)} UZS
          </p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="bg-white p-6 rounded-2xl border border-tez-gray/10 shadow-sm">
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm font-medium text-tez-gray">
              {t('portfolio.kpi.active')}
            </h3>
          </div>
          <p className="text-2xl font-bold text-tez-slate">{activeCount}</p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}
          className="bg-white p-6 rounded-2xl border border-tez-gray/10 shadow-sm">
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-tez-gray">
              {t('portfolio.kpi.completed')}
            </h3>
          </div>
          <p className="text-2xl font-bold text-tez-slate">{completedCount}</p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.3
          }}
          className="bg-white p-6 rounded-2xl border border-tez-gray/10 shadow-sm">
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-sm font-medium text-tez-gray">
              {t('portfolio.kpi.pending')}
            </h3>
          </div>
          <p className="text-2xl font-bold text-tez-slate">
            {pendingRepayments}
          </p>
        </motion.div>
      </div>

      {/* Table (Desktop) */}
      <div className="hidden md:block bg-white rounded-2xl border border-tez-gray/10 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-tez-light/50 border-b border-tez-gray/10">
              <th className="px-6 py-4 text-sm font-medium text-tez-gray">
                {t('portfolio.table.business')}
              </th>
              <th className="px-6 py-4 text-sm font-medium text-tez-gray">
                {t('portfolio.table.amount')}
              </th>
              <th className="px-6 py-4 text-sm font-medium text-tez-gray">
                {t('portfolio.table.date')}
              </th>
              <th className="px-6 py-4 text-sm font-medium text-tez-gray">
                {t('portfolio.table.status')}
              </th>
              <th className="px-6 py-4 text-sm font-medium text-tez-gray">
                {t('portfolio.table.profit')}
              </th>
              <th className="px-6 py-4 text-sm font-medium text-tez-gray">
                {t('portfolio.table.repayment')}
              </th>
              <th className="px-6 py-4 text-sm font-medium text-tez-gray"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tez-gray/10">
            {investments.map((inv) =>
            <tr
              key={inv.id}
              onClick={() => setSelectedInvestment(inv)}
              className="hover:bg-tez-light/30 transition-colors cursor-pointer group">
              
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                    src={inv.businessImage}
                    alt={inv.businessName}
                    className="w-10 h-10 rounded-lg object-cover" />
                  
                    <span className="font-medium text-tez-slate">
                      {inv.businessName}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-tez-slate">
                  {formatAmount(inv.amount)} UZS
                </td>
                <td className="px-6 py-4 text-sm text-tez-gray">
                  {formatDate(inv.date)}
                </td>
                <td className="px-6 py-4">
                  <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(inv.status)}`}>
                  
                    {getStatusText(inv.status)}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-tez-emerald">
                  +{formatAmount(inv.expectedProfit)} UZS
                </td>
                <td className="px-6 py-4 text-sm text-tez-gray">
                  {formatDate(inv.repaymentDate)}
                </td>
                <td className="px-6 py-4 text-right">
                  {isCancellable(inv.date) &&
                <div
                  className="relative inline-block"
                  onClick={(e) => e.stopPropagation()}>
                  
                      {cancelConfirmId === inv.id ?
                  <div className="flex items-center gap-2 bg-white shadow-lg border border-tez-gray/20 rounded-lg p-2 absolute right-0 top-1/2 -translate-y-1/2 z-10 w-max">
                          <span className="text-xs text-tez-slate font-medium mr-2">
                            Confirm?
                          </span>
                          <button
                      onClick={(e) => handleCancel(inv.id, e)}
                      className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200">
                      
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button
                      onClick={() => setCancelConfirmId(null)}
                      className="p-1 bg-tez-light text-tez-gray rounded hover:bg-tez-gray/20">
                      
                            <X className="w-4 h-4" />
                          </button>
                        </div> :

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCancelConfirmId(inv.id);
                    }}
                    className="text-xs font-medium text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    
                          {t('portfolio.cancel')}
                        </button>
                  }
                    </div>
                }
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Cards (Mobile) */}
      <div className="md:hidden space-y-4">
        {investments.map((inv) =>
        <div
          key={inv.id}
          onClick={() => setSelectedInvestment(inv)}
          className="bg-white p-4 rounded-2xl border border-tez-gray/10 shadow-sm space-y-4">
          
            <div className="flex items-center gap-3">
              <img
              src={inv.businessImage}
              alt={inv.businessName}
              className="w-12 h-12 rounded-lg object-cover" />
            
              <div className="flex-1">
                <h3 className="font-medium text-tez-slate">
                  {inv.businessName}
                </h3>
                <p className="text-xs text-tez-gray">{formatDate(inv.date)}</p>
              </div>
              <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(inv.status)}`}>
              
                {getStatusText(inv.status)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-tez-gray/10">
              <div>
                <p className="text-xs text-tez-gray mb-1">
                  {t('portfolio.table.amount')}
                </p>
                <p className="font-medium text-tez-slate">
                  {formatAmount(inv.amount)}
                </p>
              </div>
              <div>
                <p className="text-xs text-tez-gray mb-1">
                  {t('portfolio.table.profit')}
                </p>
                <p className="font-medium text-tez-emerald">
                  +{formatAmount(inv.expectedProfit)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-tez-gray mb-1">
                  {t('portfolio.table.repayment')}
                </p>
                <p className="text-sm font-medium text-tez-slate">
                  {formatDate(inv.repaymentDate)}
                </p>
              </div>
              {isCancellable(inv.date) &&
            <div onClick={(e) => e.stopPropagation()}>
                  {cancelConfirmId === inv.id ?
              <div className="flex items-center gap-2">
                      <button
                  onClick={(e) => handleCancel(inv.id, e)}
                  className="p-1.5 bg-red-100 text-red-600 rounded-lg">
                  
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                  onClick={() => setCancelConfirmId(null)}
                  className="p-1.5 bg-tez-light text-tez-gray rounded-lg">
                  
                        <X className="w-4 h-4" />
                      </button>
                    </div> :

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCancelConfirmId(inv.id);
                }}
                className="text-xs font-medium text-red-500 bg-red-50 px-3 py-1.5 rounded-lg">
                
                      Cancel
                    </button>
              }
                </div>
            }
            </div>
          </div>
        )}
      </div>

      {selectedInvestment &&
      <InvestmentDetailModal
        isOpen={!!selectedInvestment}
        onClose={() => setSelectedInvestment(null)}
        investment={selectedInvestment}
        opportunity={mockOpportunities.find(
          (o) => o.id === selectedInvestment.opportunityId
        )} />

      }
    </div>);

}