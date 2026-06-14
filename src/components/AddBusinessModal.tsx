import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { OpportunityCard } from './OpportunityCard';
interface AddBusinessModalProps {
  onClose: () => void;
}
export function AddBusinessModal({ onClose }: AddBusinessModalProps) {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Small Business',
    description: '',
    location: 'Tashkent',
    amount: '',
    period: '12',
    profit: ''
  });
  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);
  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };
  const mockPreviewData = {
    id: 'preview',
    businessName: formData.name || 'Business Name',
    image:
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80',
    category: formData.category as any,
    requestedAmount: Number(formData.amount) || 50000000,
    shortDescription:
    formData.description || 'Business description will appear here.',
    location: formData.location as any,
    fundingProgress: 0,
    rating: 0,
    daysRemaining: 30,
    expectedReturn: Number(formData.profit) || 20,
    monthlyRevenue: 0,
    growth: 0,
    riskLevel: 'Medium' as const
  };
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        exit={{
          opacity: 0,
          scale: 0.95
        }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-tez-slate">
            {isSuccess ?
            t('add_business.title') :
            t(`add_business.step${step}`)}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-tez-gray hover:text-tez-slate hover:bg-tez-light rounded-full transition-colors">
            
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {isSuccess ?
            <motion.div
              key="success"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="flex flex-col items-center justify-center py-12 text-center">
              
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-tez-emerald" />
                </div>
                <h3 className="text-2xl font-bold text-tez-slate mb-2">
                  {t('add_business.success')}
                </h3>
                <button
                onClick={onClose}
                className="mt-8 bg-tez-slate text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 transition-colors">
                
                  {t('ratings.analytics.close')}
                </button>
              </motion.div> :
            step === 1 ?
            <motion.div
              key="step1"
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
              className="space-y-4">
              
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-1">
                    {t('add_business.name')}
                  </label>
                  <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value
                  })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none"
                  placeholder="e.g. Tashkent Textiles" />
                
                </div>
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-1">
                    {t('add_business.category')}
                  </label>
                  <select
                  value={formData.category}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value
                  })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none bg-white">
                  
                    <option value="Small Business">Small Business</option>
                    <option value="Medium Business">Medium Business</option>
                    <option value="Store">Store</option>
                    <option value="Retail">Retail</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Service">Service</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-1">
                    {t('add_business.location')}
                  </label>
                  <select
                  value={formData.location}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: e.target.value
                  })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none bg-white">
                  
                    <option value="Tashkent">Tashkent</option>
                    <option value="Samarkand">Samarkand</option>
                    <option value="Bukhara">Bukhara</option>
                    <option value="Andijan">Andijan</option>
                    <option value="Namangan">Namangan</option>
                    <option value="Fergana">Fergana</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-1">
                    {t('add_business.desc')}
                  </label>
                  <textarea
                  value={formData.description}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none h-32 resize-none"
                  placeholder="Describe your business and what the investment is for..." />
                
                </div>
              </motion.div> :
            step === 2 ?
            <motion.div
              key="step2"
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
              className="space-y-4">
              
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-1">
                    {t('add_business.amount')}
                  </label>
                  <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: e.target.value
                  })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none"
                  placeholder="e.g. 50000000" />
                
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-tez-slate mb-1">
                      {t('add_business.period')}
                    </label>
                    <input
                    type="number"
                    value={formData.period}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      period: e.target.value
                    })
                    }
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none"
                    placeholder="12" />
                  
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-tez-slate mb-1">
                      {t('add_business.profit')}
                    </label>
                    <input
                    type="number"
                    value={formData.profit}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      profit: e.target.value
                    })
                    }
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-tez-emerald focus:border-transparent outline-none"
                    placeholder="20" />
                  
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-tez-slate mb-1">
                    {t('add_business.photos')}
                  </label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-tez-gray mx-auto mb-2" />
                    <p className="text-sm text-tez-gray">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      PNG, JPG up to 10MB
                    </p>
                  </div>
                </div>
              </motion.div> :

            <motion.div
              key="step3"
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
              className="flex justify-center">
              
                <div className="w-full max-w-sm pointer-events-none">
                  <OpportunityCard opportunity={mockPreviewData} />
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!isSuccess &&
        <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-gray-50">
            <div className="flex gap-2">
              {[1, 2, 3].map((i) =>
            <div
              key={i}
              className={`h-2 w-8 rounded-full ${step >= i ? 'bg-tez-emerald' : 'bg-gray-200'}`} />

            )}
            </div>
            <div className="flex gap-3">
              {step > 1 &&
            <button
              onClick={handleBack}
              className="px-6 py-2 rounded-xl font-medium text-tez-slate hover:bg-gray-200 transition-colors flex items-center gap-2">
              
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
            }
              {step < 3 ?
            <button
              onClick={handleNext}
              className="px-6 py-2 rounded-xl font-medium bg-tez-slate text-white hover:bg-slate-800 transition-colors flex items-center gap-2">
              
                  {t('add_business.next')}
                  <ArrowRight className="w-4 h-4" />
                </button> :

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-2 rounded-xl font-medium bg-tez-emerald text-white hover:bg-emerald-600 transition-colors flex items-center gap-2 disabled:opacity-50">
              
                  {isSubmitting ?
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> :

              <>
                      {t('add_business.publish')}
                      <CheckCircle2 className="w-4 h-4" />
                    </>
              }
                </button>
            }
            </div>
          </div>
        }
      </motion.div>
    </div>);

}