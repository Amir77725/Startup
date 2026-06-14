import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start mb-6 md:mb-0">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-tez-emerald flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-bold text-lg text-tez-slate">
                Tez Business
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-tez-gray">
            <a href="#" className="hover:text-tez-emerald transition-colors">
              {t('footer.about')}
            </a>
            <a href="#" className="hover:text-tez-emerald transition-colors">
              {t('footer.terms')}
            </a>
            <a href="#" className="hover:text-tez-emerald transition-colors">
              {t('footer.privacy')}
            </a>
            <a href="#" className="hover:text-tez-emerald transition-colors">
              {t('footer.contact')}
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-8 md:flex md:items-center md:justify-between">
          <p className="text-center text-sm text-tez-gray md:text-left">
            {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>);

}