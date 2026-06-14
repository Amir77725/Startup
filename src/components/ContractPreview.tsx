import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
interface ContractPreviewProps {
  businessName: string;
  businessId: string;
  amount: number;
  expectedReturn: number;
  description: string;
  documentId?: string;
  date?: string;
}
export function ContractPreview({
  businessName,
  businessId,
  amount,
  expectedReturn,
  description,
  documentId,
  date
}: ContractPreviewProps) {
  const { t } = useLanguage();
  const formatAmount = (val: number) =>
  new Intl.NumberFormat('uz-UZ').format(val);
  const docId =
  documentId || Math.random().toString(36).substring(2, 15).toUpperCase();
  const docDate = date ?
  new Date(date).toLocaleDateString() :
  new Date().toLocaleDateString();
  return (
    <div className="bg-tez-light p-6 rounded-xl border border-tez-gray/20 font-serif text-sm text-tez-slate space-y-4 h-[400px] overflow-y-auto">
      <div className="text-center mb-6 border-b border-tez-gray/20 pb-4">
        <h4 className="text-lg font-bold uppercase tracking-wider mb-2">
          Investment Agreement
        </h4>
        <p className="text-tez-gray">Generated on {docDate}</p>
      </div>

      <h5 className="font-bold uppercase">{t('invest.step2.parties')}</h5>
      <p>
        This Agreement is entered into by and between:
        <br />
        <strong>{t('invest.step2.investor')}:</strong> Current User (ID: INV-
        {Math.floor(Math.random() * 10000)})<br />
        <strong>{t('invest.step2.business')}:</strong> {businessName} (ID: BUS-
        {businessId})
      </p>

      <h5 className="font-bold uppercase mt-6">{t('invest.step2.terms')}</h5>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>{t('invest.step2.amount')}:</strong> {formatAmount(amount)}{' '}
          UZS
        </li>
        <li>
          <strong>{t('invest.step2.profit_share')}:</strong> {expectedReturn}%
          expected return
        </li>
        <li>
          <strong>{t('invest.step1.period_label')}:</strong> 12 Months from the
          date of execution
        </li>
        <li>
          The Investor agrees to provide the Investment Amount to the Business
          for the purpose of funding the project described as "{description}".
        </li>
        <li>
          The Business agrees to repay the principal amount plus the expected
          return according to the platform's standard repayment schedule.
        </li>
        <li>
          In the event of default, the platform's standard recovery procedures
          will apply, and the Business Rating will be negatively impacted.
        </li>
      </ul>

      <div className="mt-8 pt-4 border-t border-tez-gray/20 text-xs text-tez-gray text-center">
        Document ID: {docId}
      </div>
    </div>);

}