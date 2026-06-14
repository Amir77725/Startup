import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileText,
  History,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PortfolioInvestment, Opportunity } from '../utils/types';
import { ContractPreview } from './ContractPreview';
interface InvestmentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  investment: PortfolioInvestment;
  opportunity?: Opportunity;
}
export function InvestmentDetailModal({
  isOpen,
  onClose,
  investment,
  opportunity
}: InvestmentDetailModalProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'contract' | 'history'>('contract');
  if (!isOpen) return null;
  const formatAmount = (val: number) =>
  new Intl.NumberFormat('uz-UZ').format(val);
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString();
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 className="w-5 h-5 text-tez-emerald" />;
      case 'Pending':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'Failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-tez-gray" />;
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tez-slate/50 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-tez-gray/20 bg-white sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <img
              src={investment.businessImage}
              alt={investment.businessName}
              className="w-12 h-12 rounded-lg object-cover" />
            
            <div>
              <h3 className="text-lg font-semibold text-tez-slate">
                {investment.businessName}
              </h3>
              <p className="text-sm text-tez-gray">
                {formatAmount(investment.amount)} UZS •{' '}
                {formatDate(investment.date)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-tez-gray hover:text-tez-slate hover:bg-tez-light rounded-full transition-colors">
            
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-tez-gray/20 px-6 shrink-0">
          <button
            onClick={() => setActiveTab('contract')}
            className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'contract' ? 'border-tez-emerald text-tez-emerald' : 'border-transparent text-tez-gray hover:text-tez-slate'}`}>
            
            <FileText className="w-4 h-4" />
            {t('inv_detail.tab.contract')}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 py-4 px-2 ml-6 border-b-2 font-medium text-sm transition-colors ${activeTab === 'history' ? 'border-tez-emerald text-tez-emerald' : 'border-transparent text-tez-gray hover:text-tez-slate'}`}>
            
            <History className="w-4 h-4" />
            {t('inv_detail.tab.history')}
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 bg-tez-light/30">
          <AnimatePresence mode="wait">
            {activeTab === 'contract' &&
            <motion.div
              key="contract"
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: 20
              }}
              className="space-y-6">
              
                <ContractPreview
                businessName={investment.businessName}
                businessId={investment.opportunityId}
                amount={investment.amount}
                expectedReturn={
                opportunity ?
                opportunity.expectedReturn :
                Math.round(
                  investment.expectedProfit / investment.amount * 100
                )
                }
                description={
                opportunity ?
                opportunity.shortDescription :
                'Business Investment'
                }
                documentId={investment.contractId}
                date={investment.date} />
              

                <div className="bg-white p-6 rounded-xl border border-tez-gray/20 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-tez-gray mb-1">
                      {t('inv_detail.signed_by')}
                    </p>
                    <p className="text-xl font-serif italic text-tez-slate">
                      {investment.signature}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-tez-emerald" />
                  </div>
                </div>
              </motion.div>
            }

            {activeTab === 'history' &&
            <motion.div
              key="history"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="bg-white rounded-xl border border-tez-gray/20 overflow-hidden">
              
                <div className="divide-y divide-tez-gray/10">
                  {investment.transactions.map((tx) =>
                <div
                  key={tx.id}
                  className="p-4 flex items-center justify-between hover:bg-tez-light/50 transition-colors">
                  
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-tez-light flex items-center justify-center">
                          {getStatusIcon(tx.status)}
                        </div>
                        <div>
                          <p className="font-medium text-tez-slate">
                            {tx.type === 'Investment' &&
                        t('inv_detail.tx.investment')}
                            {tx.type === 'Repayment' &&
                        t('inv_detail.tx.repayment')}
                            {tx.type === 'Fee' && t('inv_detail.tx.fee')}
                          </p>
                          <p className="text-xs text-tez-gray">
                            {formatDate(tx.date)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                      className={`font-semibold ${tx.type === 'Repayment' ? 'text-tez-emerald' : 'text-tez-slate'}`}>
                      
                          {tx.type === 'Repayment' ? '+' : ''}
                          {formatAmount(tx.amount)} UZS
                        </p>
                        <p className="text-xs text-tez-gray">
                          {tx.status === 'Completed' &&
                      t('inv_detail.tx.completed')}
                          {tx.status === 'Pending' &&
                      t('inv_detail.tx.pending')}
                          {tx.status === 'Failed' && t('inv_detail.tx.failed')}
                        </p>
                      </div>
                    </div>
                )}
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </motion.div>
    </div>);

}