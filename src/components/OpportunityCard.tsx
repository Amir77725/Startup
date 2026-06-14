import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Clock } from 'lucide-react';
import { Opportunity } from '../utils/types';
import { useLanguage } from '../contexts/LanguageContext';
interface OpportunityCardProps {
  opportunity: Opportunity;
}
export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const { t } = useLanguage();
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ', {
      style: 'currency',
      currency: 'UZS',
      maximumFractionDigits: 0
    }).format(amount);
  };
  return (
    <motion.div
      whileHover={{
        y: -4
      }}
      whileTap={{
        scale: 0.98
      }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full cursor-pointer">
      
      <Link
        to={`/opportunity/${opportunity.id}`}
        className="flex flex-col h-full">
        
        {/* Image Section */}
        <div className="relative h-48 w-full overflow-hidden bg-tez-light">
          <img
            src={opportunity.image}
            alt={opportunity.businessName}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
          
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-tez-slate">
            {opportunity.category}
          </div>
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-tez-slate">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            {opportunity.rating}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-tez-slate line-clamp-1">
              {opportunity.businessName}
            </h3>
          </div>

          <div className="flex items-center gap-1 text-tez-gray text-sm mb-3">
            <MapPin className="w-4 h-4" />
            <span>{opportunity.location}</span>
          </div>

          <p className="text-sm text-tez-gray line-clamp-2 mb-4 flex-1">
            {opportunity.shortDescription}
          </p>

          {/* Funding Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-semibold text-tez-slate">
                {formatCurrency(opportunity.requestedAmount)}
              </span>
              <span className="text-tez-emerald font-medium">
                {opportunity.fundingProgress}% {t('card.funded')}
              </span>
            </div>
            <div className="w-full bg-tez-light rounded-full h-2 overflow-hidden">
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
                className="bg-tez-emerald h-full rounded-full" />
              
            </div>
          </div>

          {/* Footer Stats */}
          <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
            <div className="flex flex-col">
              <span className="text-tez-gray text-xs">Expected Return</span>
              <span className="font-bold text-tez-emerald">
                {opportunity.expectedReturn}%
              </span>
            </div>
            <div className="flex items-center gap-1 text-tez-gray bg-tez-light px-2 py-1 rounded-md">
              <Clock className="w-4 h-4" />
              <span className="font-medium">
                {opportunity.daysRemaining} {t('card.days_left')}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>);

}