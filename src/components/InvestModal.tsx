import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Opportunity } from '../utils/types';
import { ContractPreview } from './ContractPreview';
interface InvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunity: Opportunity;
}
type Step = 'amount' | 'contract' | 'signature' | 'success';
export function InvestModal({
  isOpen,
  onClose,
  opportunity
}: InvestModalProps) {
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>('amount');
  const [amount, setAmount] = useState<string>(
    opportunity.requestedAmount.toString()
  );
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [signature, setSignature] = useState('');
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds
  // Format amount with commas
  const formatAmount = (val: number) =>
  new Intl.NumberFormat('uz-UZ').format(val);
  // Countdown timer
  useEffect(() => {
    if (!isOpen || step === 'success') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, step]);
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor(seconds % 3600 / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
  // Calculate expected return
  const numAmount = parseInt(amount.replace(/\D/g, '') || '0', 10);
  const expectedReturnAmount = numAmount * (opportunity.expectedReturn / 100);
  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep('amount');
      setAmount(opportunity.requestedAmount.toString());
      setAcceptedTerms(false);
      setSignature('');
      setTimeLeft(7200);
    }
  }, [isOpen, opportunity]);
  if (!isOpen) return null;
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
        className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-tez-gray/20 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-tez-slate">
              {step === 'amount' && t('invest.step1.title')}
              {step === 'contract' && t('invest.step2.title')}
              {step === 'signature' && t('invest.step3.title')}
              {step === 'success' && t('invest.success.title')}
            </h3>
            {step !== 'success' &&
            <div className="flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-medium border border-orange-100">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            }
          </div>
          <button
            onClick={onClose}
            className="p-2 text-tez-gray hover:text-tez-slate hover:bg-tez-light rounded-full transition-colors">
            
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'amount' &&
            <motion.div
              key="amount"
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
              className="space-y-6">
              
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-2">
                    {t('invest.step1.amount_label')}
                  </label>
                  <div className="relative">
                    <input
                    type="text"
                    value={formatAmount(numAmount)}
                    onChange={(e) =>
                    setAmount(e.target.value.replace(/\D/g, ''))
                    }
                    className="w-full px-4 py-3 text-lg border border-tez-gray/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-tez-emerald/50 focus:border-tez-emerald text-tez-slate font-medium" />
                  
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                      <span className="text-tez-gray">UZS</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {[5000000, 10000000, 50000000].map((preset) =>
                  <button
                    key={preset}
                    onClick={() => setAmount(preset.toString())}
                    className="px-3 py-1.5 text-xs font-medium text-tez-slate bg-tez-light hover:bg-tez-gray/10 rounded-lg transition-colors border border-tez-gray/20">
                    
                        +{formatAmount(preset)}
                      </button>
                  )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 bg-tez-light rounded-xl border border-tez-gray/10">
                  <div>
                    <p className="text-xs text-tez-gray mb-1">
                      {t('invest.step1.return_label')} (
                      {opportunity.expectedReturn}%)
                    </p>
                    <p className="text-lg font-semibold text-tez-emerald">
                      +{formatAmount(expectedReturnAmount)} UZS
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-tez-gray mb-1">
                      {t('invest.step1.period_label')}
                    </p>
                    <p className="text-lg font-semibold text-tez-slate">
                      {t('invest.step1.period_value')}
                    </p>
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-5 h-5 text-tez-emerald border-tez-gray/30 rounded focus:ring-tez-emerald" />
                
                  <span className="text-sm text-tez-slate">
                    {t('invest.step1.terms')}
                  </span>
                </label>

                <button
                onClick={() => setStep('contract')}
                disabled={!acceptedTerms || numAmount <= 0}
                className="w-full py-3.5 bg-tez-emerald text-white font-medium rounded-xl hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                
                  {t('invest.step1.next')}
                </button>
              </motion.div>
            }

            {step === 'contract' &&
            <motion.div
              key="contract"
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
              className="space-y-6">
              
                <ContractPreview
                businessName={opportunity.businessName}
                businessId={opportunity.id}
                amount={numAmount}
                expectedReturn={opportunity.expectedReturn}
                description={opportunity.shortDescription} />
              

                <div className="flex gap-3">
                  <button
                  onClick={() => setStep('amount')}
                  className="flex-1 py-3.5 bg-tez-light text-tez-slate font-medium rounded-xl hover:bg-tez-gray/10 transition-colors border border-tez-gray/20">
                  
                    Back
                  </button>
                  <button
                  onClick={() => setStep('signature')}
                  className="flex-[2] py-3.5 bg-tez-emerald text-white font-medium rounded-xl hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
                  
                    <FileText className="w-5 h-5" />
                    {t('invest.step2.sign')}
                  </button>
                </div>
              </motion.div>
            }

            {step === 'signature' &&
            <motion.div
              key="signature"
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
              className="space-y-6">
              
                <div className="text-center space-y-2 mb-8">
                  <div className="w-16 h-16 bg-tez-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-tez-emerald" />
                  </div>
                  <p className="text-tez-slate">{t('invest.step3.desc')}</p>
                </div>

                <div>
                  <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder={t('invest.step3.placeholder')}
                  className="w-full px-4 py-4 text-xl font-serif italic border-b-2 border-tez-gray/30 bg-tez-light/50 focus:outline-none focus:border-tez-emerald text-center text-tez-slate" />
                
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                  onClick={() => setStep('contract')}
                  className="flex-1 py-3.5 bg-tez-light text-tez-slate font-medium rounded-xl hover:bg-tez-gray/10 transition-colors border border-tez-gray/20">
                  
                    Back
                  </button>
                  <button
                  onClick={() => setStep('success')}
                  disabled={signature.trim().length < 3}
                  className="flex-[2] py-3.5 bg-tez-emerald text-white font-medium rounded-xl hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                  
                    {t('invest.step3.confirm')}
                  </button>
                </div>
              </motion.div>
            }

            {step === 'success' &&
            <motion.div
              key="success"
              initial={{
                opacity: 0,
                scale: 0.95
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              className="text-center py-8 space-y-6">
              
                <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                transition={{
                  type: 'spring',
                  damping: 12,
                  stiffness: 100,
                  delay: 0.1
                }}
                className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
                
                  <CheckCircle2 className="w-12 h-12 text-tez-emerald" />
                </motion.div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-tez-slate">
                    {t('invest.success.title')}
                  </h4>
                  <p className="text-tez-gray max-w-sm mx-auto">
                    {t('invest.success.desc')}
                  </p>
                </div>

                <div className="p-4 bg-tez-light rounded-xl border border-tez-gray/10 inline-block text-left mb-4">
                  <p className="text-sm text-tez-gray mb-1">
                    Investment Amount
                  </p>
                  <p className="text-xl font-bold text-tez-slate">
                    {formatAmount(numAmount)} UZS
                  </p>
                </div>

                <button
                onClick={onClose}
                className="w-full py-3.5 bg-tez-slate text-white font-medium rounded-xl hover:bg-slate-800 transition-colors">
                
                  {t('invest.success.button')}
                </button>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </motion.div>
    </div>);

}