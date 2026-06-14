import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../utils/translations';
import { BusinessRanking } from '../utils/types';
interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  business: BusinessRanking | null;
}
export function AnalyticsModal({
  isOpen,
  onClose,
  business
}: AnalyticsModalProps) {
  const { language } = useLanguage();
  const t = (key: string) => translations[language][key] || key;
  if (!isOpen || !business) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tez-slate/50 backdrop-blur-sm">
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
          className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
          
          <div className="p-4 border-b border-tez-light flex justify-between items-center bg-white sticky top-0 z-10">
            <h2 className="text-lg font-semibold text-tez-slate">
              {t('ratings.analytics.title')}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-tez-light rounded-full transition-colors text-tez-gray">
              
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-tez-slate mb-1">
                {business.name}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 font-medium">
                  ★ {business.rating}
                </span>
                <span className="text-tez-gray text-sm">•</span>
                <span
                  className={`text-sm font-medium px-2 py-0.5 rounded-full ${business.status === 'Top' ? 'bg-emerald-100 text-emerald-700' : business.status === 'Rising' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>
                  
                  {business.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-tez-light p-4 rounded-xl">
                <div className="flex items-center gap-2 text-tez-gray mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">
                    {t('ratings.analytics.return')}
                  </span>
                </div>
                <p className="text-lg font-semibold text-tez-slate">
                  {business.returnPercentage}%
                </p>
              </div>
              <div className="bg-tez-light p-4 rounded-xl">
                <div className="flex items-center gap-2 text-tez-gray mb-1">
                  <Activity className="w-4 h-4" />
                  <span className="text-sm">{t('detail.growth')}</span>
                </div>
                <p
                  className={`text-lg font-semibold ${business.growth >= 0 ? 'text-tez-emerald' : 'text-red-500'}`}>
                  
                  {business.growth > 0 ? '+' : ''}
                  {business.growth}%
                </p>
              </div>
              <div className="bg-tez-light p-4 rounded-xl col-span-2">
                <div className="flex items-center gap-2 text-tez-gray mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-sm">{t('detail.revenue')}</span>
                </div>
                <p className="text-lg font-semibold text-tez-slate">
                  {business.revenue.toLocaleString()} UZS
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-tez-light text-tez-slate rounded-xl font-medium hover:bg-gray-200 transition-colors">
              
              {t('ratings.analytics.close')}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>);

}