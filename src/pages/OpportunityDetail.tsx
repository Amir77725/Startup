import React, { useEffect, useState, Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Star,
  TrendingUp,
  ShieldCheck,
  MessageCircle,
  ArrowLeft,
  Clock,
  CheckCircle2 } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockOpportunities } from '../utils/mockData';
import { ChatModal } from '../components/ChatModal';
import { InvestModal } from '../components/InvestModal';
import { useScreenInit } from '../useScreenInit';
export function OpportunityDetail() {
  useScreenInit();
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isInvestOpen, setIsInvestOpen] = useState(false);
  const [mainImage, setMainImage] = useState('');
  const opportunity = mockOpportunities.find((o) => o.id === id);
  useEffect(() => {
    if (opportunity) {
      setMainImage(opportunity.image);
    }
  }, [opportunity]);
  if (!opportunity) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-tez-gray">Opportunity not found.</p>
      </div>);

  }
  const formatAmount = (val: number) =>
  new Intl.NumberFormat('uz-UZ').format(val);
  // Generate some mock gallery images based on the main image to simulate a gallery
  const galleryImages = [
  opportunity.image,
  `${opportunity.image}&auto=format&fit=crop&w=800&q=80&sig=1`,
  `${opportunity.image}&auto=format&fit=crop&w=800&q=80&sig=2`,
  `${opportunity.image}&auto=format&fit=crop&w=800&q=80&sig=3`];

  const ownerName = 'Alisher Rustamov'; // Mock owner name
  return (
    <div className="flex-1 bg-tez-light pb-24 lg:pb-12">
      {/* Top Bar for Mobile */}
      <div className="lg:hidden sticky top-0 z-20 bg-white border-b border-tez-gray/10 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-tez-slate">
          
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-semibold text-tez-slate truncate">
          {opportunity.businessName}
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Desktop Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="hidden lg:flex items-center gap-2 text-tez-gray hover:text-tez-slate transition-colors mb-6">
          
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Gallery */}
            <div className="space-y-4">
              <motion.div
                layoutId={`image-${opportunity.id}`}
                className="aspect-video w-full rounded-2xl overflow-hidden bg-tez-gray/10">
                
                <img
                  src={mainImage}
                  alt={opportunity.businessName}
                  className="w-full h-full object-cover" />
                
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {galleryImages.map((img, idx) =>
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`aspect-video rounded-xl overflow-hidden border-2 transition-all ${mainImage === img ? 'border-tez-emerald' : 'border-transparent hover:border-tez-gray/30'}`}>
                  
                    <img
                    src={img}
                    alt="Thumbnail"
                    className="w-full h-full object-cover" />
                  
                  </button>
                )}
              </div>
            </div>

            {/* Header Info (Mobile mostly, but visible on desktop too) */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-white border border-tez-gray/20 text-tez-slate text-xs font-medium rounded-full">
                  {opportunity.category}
                </span>
                <div className="flex items-center gap-1 text-tez-gray text-sm">
                  <MapPin className="w-4 h-4" />
                  {opportunity.location}
                </div>
              </div>
              <h1 className="text-3xl font-bold text-tez-slate mb-4">
                {opportunity.businessName}
              </h1>
              <p className="text-tez-slate/80 text-lg leading-relaxed">
                {opportunity.shortDescription}
              </p>
            </div>

            {/* Business Description */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-tez-gray/10">
              <h2 className="text-xl font-bold text-tez-slate mb-4">
                {t('detail.about')}
              </h2>
              <div className="space-y-4 text-tez-slate/80 leading-relaxed">
                <p>
                  We are seeking investment to expand our operations and meet
                  the growing market demand. With over 5 years of experience in
                  the {opportunity.category.toLowerCase()} sector, we have
                  established a strong customer base and reliable supply chains.
                </p>
                <p>
                  The requested funds of{' '}
                  {formatAmount(opportunity.requestedAmount)} UZS will be
                  allocated towards purchasing new equipment, expanding our
                  facility, and increasing our working capital to handle larger
                  orders. We project a {opportunity.growth}% growth in revenue
                  within the first 12 months following this investment.
                </p>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-tez-gray/10">
              <h2 className="text-xl font-bold text-tez-slate mb-6">
                {t('detail.metrics')}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-tez-gray mb-1">
                    {t('detail.revenue')}
                  </p>
                  <p className="text-lg font-semibold text-tez-slate">
                    {opportunity.monthlyRevenue > 0 ?
                    `${formatAmount(opportunity.monthlyRevenue)} UZS` :
                    'Pre-revenue'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-tez-gray mb-1">
                    {t('detail.growth')}
                  </p>
                  <div className="flex items-center gap-1">
                    <TrendingUp
                      className={`w-4 h-4 ${opportunity.growth > 0 ? 'text-tez-emerald' : 'text-tez-gray'}`} />
                    
                    <p
                      className={`text-lg font-semibold ${opportunity.growth > 0 ? 'text-tez-emerald' : 'text-tez-slate'}`}>
                      
                      +{opportunity.growth}%
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-tez-gray mb-1">
                    {t('detail.repayment_history')}
                  </p>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-tez-emerald" />
                    <p className="text-lg font-semibold text-tez-slate">
                      {t('detail.on_time')}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-tez-gray mb-1">
                    {t('detail.risk_level')}
                  </p>
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${opportunity.riskLevel === 'Low' ? 'bg-emerald-50 text-emerald-700' : opportunity.riskLevel === 'Medium' ? 'bg-orange-50 text-orange-700' : 'bg-red-50 text-red-700'}`}>
                    
                    {opportunity.riskLevel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Invest Card & Owner Info */}
          <div className="space-y-6">
            {/* Invest Card (Sticky on Desktop) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-tez-gray/10 lg:sticky lg:top-24">
              <div className="mb-6">
                <p className="text-sm text-tez-gray mb-1">
                  {t('card.requested')}
                </p>
                <p className="text-3xl font-bold text-tez-slate">
                  {formatAmount(opportunity.requestedAmount)}{' '}
                  <span className="text-lg text-tez-gray font-normal">UZS</span>
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center pb-4 border-b border-tez-gray/10">
                  <span className="text-tez-gray">
                    {t('detail.expected_return')}
                  </span>
                  <span className="font-semibold text-tez-emerald text-lg">
                    +{opportunity.expectedReturn}%
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-tez-gray/10">
                  <span className="text-tez-gray">{t('detail.rating')}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-tez-slate">
                      {opportunity.rating}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-tez-gray">Time Remaining</span>
                  <div className="flex items-center gap-1 text-tez-slate font-medium">
                    <Clock className="w-4 h-4 text-tez-gray" />
                    {opportunity.daysRemaining} {t('card.days_left')}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-tez-slate">
                    {opportunity.fundingProgress}% {t('card.funded')}
                  </span>
                </div>
                <div className="h-2 w-full bg-tez-light rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: `${opportunity.fundingProgress}%`
                    }}
                    transition={{
                      duration: 1,
                      ease: 'easeOut'
                    }}
                    className="h-full bg-tez-emerald rounded-full" />
                  
                </div>
              </div>

              <button
                onClick={() => setIsInvestOpen(true)}
                className="w-full py-4 bg-tez-emerald text-white font-semibold rounded-xl hover:bg-emerald-600 transition-colors shadow-sm shadow-emerald-200 hidden lg:block">
                
                {t('detail.invest')}
              </button>
            </div>

            {/* Owner Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-tez-gray/10">
              <h3 className="font-bold text-tez-slate mb-4">
                {t('detail.owner')}
              </h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-tez-light rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(ownerName)}&background=1F2937&color=fff`}
                    alt={ownerName}
                    className="w-full h-full object-cover" />
                  
                </div>
                <div>
                  <h4 className="font-semibold text-tez-slate">{ownerName}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1 text-xs font-medium text-tez-emerald bg-emerald-50 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      {t('detail.verified')}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-tez-gray">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      4.9
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(true)}
                className="w-full py-3 bg-tez-light text-tez-slate font-medium rounded-xl hover:bg-tez-gray/10 transition-colors flex items-center justify-center gap-2 border border-tez-gray/20">
                
                <MessageCircle className="w-4 h-4" />
                {t('detail.chat')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Invest Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-tez-gray/10 lg:hidden z-30 pb-safe">
        <button
          onClick={() => setIsInvestOpen(true)}
          className="w-full py-3.5 bg-tez-emerald text-white font-semibold rounded-xl shadow-sm shadow-emerald-200">
          
          {t('detail.invest')}
        </button>
      </div>

      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        ownerName={ownerName} />
      

      <InvestModal
        isOpen={isInvestOpen}
        onClose={() => setIsInvestOpen(false)}
        opportunity={opportunity} />
      
    </div>);

}