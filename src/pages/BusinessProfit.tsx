import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Upload,
  FileText,
  CheckCircle2 } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockOwnerBusinesses } from '../utils/mockData';
export function BusinessProfit() {
  const { t } = useLanguage();
  const [uploadedReports, setUploadedReports] = useState<
    Record<string, boolean>>(
    {});
  const handleUpload = (businessId: string) => {
    // Simulate upload
    setTimeout(() => {
      setUploadedReports((prev) => ({
        ...prev,
        [businessId]: true
      }));
    }, 1000);
  };
  const getProfitStatusIcon = (status: string) => {
    switch (status) {
      case 'Growing':
        return <TrendingUp className="w-5 h-5 text-tez-emerald" />;
      case 'Declining':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <Minus className="w-5 h-5 text-amber-500" />;
    }
  };
  const getProfitStatusColor = (status: string) => {
    switch (status) {
      case 'Growing':
        return 'text-tez-emerald bg-emerald-50';
      case 'Declining':
        return 'text-red-500 bg-red-50';
      default:
        return 'text-amber-500 bg-amber-50';
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-tez-slate mb-2">
          {t('owner.business.title')}
        </h1>
        <p className="text-tez-gray">
          Track your business performance and upload monthly reports.
        </p>
      </div>

      <div className="space-y-6">
        {mockOwnerBusinesses.map((business, index) =>
        <motion.div
          key={business.id}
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
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Business Info */}
              <div className="flex items-start gap-4 lg:w-1/3">
                <img
                src={business.image}
                alt={business.name}
                className="w-20 h-20 rounded-xl object-cover" />
              
                <div>
                  <h3 className="text-lg font-bold text-tez-slate mb-1">
                    {business.name}
                  </h3>
                  <p className="text-sm text-tez-gray mb-2">
                    {business.category}
                  </p>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                    {business.status}
                  </span>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 lg:w-1/3">
                <div className="bg-tez-light rounded-xl p-4">
                  <p className="text-xs text-tez-gray mb-1">Monthly Revenue</p>
                  <p className="font-bold text-tez-slate">
                    {business.revenue.toLocaleString()} UZS
                  </p>
                </div>
                <div className="bg-tez-light rounded-xl p-4">
                  <p className="text-xs text-tez-gray mb-1">Growth</p>
                  <div className="flex items-center gap-1">
                    <p
                    className={`font-bold ${business.growth >= 0 ? 'text-tez-emerald' : 'text-red-500'}`}>
                    
                      {business.growth > 0 ? '+' : ''}
                      {business.growth}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Status & Action */}
              <div className="flex flex-col justify-between lg:w-1/3 gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-tez-gray">
                    Profit Status
                  </span>
                  <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${getProfitStatusColor(business.profitStatus)}`}>
                  
                    {getProfitStatusIcon(business.profitStatus)}
                    <span className="text-sm font-medium">
                      {t(
                      `owner.business.status.${business.profitStatus.toLowerCase()}`
                    )}
                    </span>
                  </div>
                </div>

                {uploadedReports[business.id] ?
              <div className="flex items-center justify-center gap-2 w-full bg-emerald-50 text-emerald-700 py-3 rounded-xl font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Report Uploaded
                  </div> :

              <button
                onClick={() => handleUpload(business.id)}
                className="flex items-center justify-center gap-2 w-full bg-tez-slate text-white hover:bg-slate-800 py-3 rounded-xl font-medium transition-colors">
                
                    <Upload className="w-5 h-5" />
                    {t('owner.business.upload_report')}
                  </button>
              }
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>);

}