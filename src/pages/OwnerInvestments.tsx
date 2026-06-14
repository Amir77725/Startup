import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, Users, Clock, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockOwnerInvestments } from '../utils/mockData';
export function OwnerInvestments() {
  const { t } = useLanguage();
  const [selectedInvestment, setSelectedInvestment] = useState<string | null>(
    null
  );
  const totalReceived = mockOwnerInvestments.reduce(
    (sum, inv) => sum + inv.amountInvested,
    0
  );
  const activeInvestors = mockOwnerInvestments.length;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-tez-slate mb-2">
          {t('owner.investments.title')}
        </h1>
        <p className="text-tez-gray">
          Manage your investors and upcoming repayments.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-tez-emerald" />
            </div>
            <div>
              <p className="text-sm font-medium text-tez-gray">
                {t('owner.investments.total_received')}
              </p>
              <h3 className="text-2xl font-bold text-tez-slate">
                {totalReceived.toLocaleString()} UZS
              </h3>
            </div>
          </div>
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
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-tez-gray">
                {t('owner.investments.active_investors')}
              </p>
              <h3 className="text-2xl font-bold text-tez-slate">
                {activeInvestors}
              </h3>
            </div>
          </div>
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
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-tez-gray">
                {t('owner.investments.next_repayment')}
              </p>
              <h3 className="text-xl font-bold text-tez-slate">
                {new Date(
                  mockOwnerInvestments[2].repaymentDeadline
                ).toLocaleDateString()}
              </h3>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Investors List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockOwnerInvestments.map((inv, index) =>
        <motion.div
          key={inv.id}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1
          }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
          
            <div className="flex items-center gap-4 mb-6">
              <img
              src={inv.investorAvatar}
              alt={inv.investorName}
              className="w-12 h-12 rounded-full object-cover" />
            
              <div>
                <h4 className="font-bold text-tez-slate">{inv.investorName}</h4>
                <p className="text-sm text-tez-gray">Investor</p>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div className="flex justify-between items-center">
                <span className="text-sm text-tez-gray">Amount Invested</span>
                <span className="font-medium text-tez-slate">
                  {inv.amountInvested.toLocaleString()} UZS
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-tez-gray">Expected Return</span>
                <span className="font-medium text-tez-emerald">
                  {inv.returnPercentage}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-tez-gray">Remaining Days</span>
                <span className="font-medium text-tez-slate">
                  {inv.remainingDays} days
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-tez-gray">Deadline</span>
                <span className="font-medium text-tez-slate">
                  {new Date(inv.repaymentDeadline).toLocaleDateString()}
                </span>
              </div>
            </div>

            <button
            onClick={() => setSelectedInvestment(inv.id)}
            className="mt-6 w-full bg-tez-light text-tez-slate hover:bg-tez-emerald hover:text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
            
              {t('owner.investments.make_repayment')}
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Repayment Modal */}
      {selectedInvestment &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden p-6">
          
            <h3 className="text-xl font-bold text-tez-slate mb-2">
              {t('owner.investments.repayment_modal.title')}
            </h3>
            <p className="text-tez-gray mb-6">
              {t('owner.investments.repayment_modal.desc')}
            </p>

            <div className="bg-tez-light rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-tez-gray">Amount Due</span>
                <span className="font-bold text-tez-slate">
                  {(
                mockOwnerInvestments.find(
                  (i) => i.id === selectedInvestment
                )?.amountInvested || 0).
                toLocaleString()}{' '}
                  UZS
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-tez-gray">Platform Fee</span>
                <span className="font-medium text-tez-slate">0 UZS</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
              onClick={() => setSelectedInvestment(null)}
              className="flex-1 py-3 rounded-xl font-medium text-tez-slate bg-gray-100 hover:bg-gray-200 transition-colors">
              
                Cancel
              </button>
              <button
              onClick={() => setSelectedInvestment(null)}
              className="flex-1 py-3 rounded-xl font-medium text-white bg-tez-emerald hover:bg-emerald-600 transition-colors">
              
                {t('owner.investments.repayment_modal.confirm')}
              </button>
            </div>
          </motion.div>
        </div>
      }
    </div>);

}