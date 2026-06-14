import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
interface StubPageProps {
  titleKey: string;
  descKey: string;
}
export function StubPage({ titleKey, descKey }: StubPageProps) {
  const { t } = useLanguage();
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
      <div className="w-16 h-16 bg-tez-light rounded-2xl flex items-center justify-center mb-6">
        <div className="w-8 h-8 border-4 border-tez-emerald border-t-transparent rounded-full animate-spin"></div>
      </div>
      <h1 className="text-2xl font-bold text-tez-slate mb-2">{t(titleKey)}</h1>
      <p className="text-tez-gray max-w-md">
        {t(descKey)} <br />
        <span className="text-sm mt-2 inline-block bg-tez-light px-3 py-1 rounded-full text-tez-slate">
          {t('stub.coming_soon')}
        </span>
      </p>
    </div>);

}