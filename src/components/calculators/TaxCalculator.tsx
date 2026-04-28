import { useState } from 'react';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { Receipt, Info, ArrowLeftRight } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { formatCurrency } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export default function TaxCalculator() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [amount, setAmount] = useState(10000);
  const [taxRate, setTaxRate] = useState(18);
  const [isInclusive, setIsInclusive] = useState(false);

  const calculateTax = () => {
    if (isInclusive) {
      const base = amount / (1 + taxRate / 100);
      const tax = amount - base;
      return { base, tax, total: amount };
    } else {
      const tax = amount * (taxRate / 100);
      const total = amount + tax;
      return { base: amount, tax, total };
    }
  };

  const results = calculateTax();

  return (
    <section id="tax" className="py-24 px-4 md:px-12 bg-[var(--bg-muted)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-900/10 flex items-center justify-center text-slate-900">
              <Receipt className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-primary)]">{t('tax.title')}</h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-2xl text-lg font-medium">
            {t('tax.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-10 bg-[var(--bg-surface)] border-none ring-1 ring-slate-200 shadow-none">
              <SliderInput label={t('tax.transaction_val')} min={100} max={1000000} step={100} value={amount} prefix={symbol} onChange={setAmount} />
              <SliderInput label={t('tax.tax_rate_perc')} min={1} max={50} step={0.5} value={taxRate} unit="%" onChange={setTaxRate} />
              
              <div className="mt-8 p-1.5 bg-slate-100 rounded-2xl flex items-center gap-1">
                 <button 
                  onClick={() => setIsInclusive(false)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!isInclusive ? 'bg-white shadow-sm text-brand-primary' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                   {t('tax.exclusive')}
                 </button>
                 <button 
                  onClick={() => setIsInclusive(true)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isInclusive ? 'bg-white shadow-sm text-brand-primary' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                   {t('tax.inclusive')}
                 </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResultCard 
                label={isInclusive ? t('tax.net_base') : t('tax.gross_total')} 
                value={isInclusive ? results.base : results.total} 
              />
              <MetricCard label={t('tax.levy_amount')} value={results.tax} highlight />
              <MetricCard label={isInclusive ? t('tax.gross_total') : t('tax.net_base')} value={isInclusive ? results.total : results.base} />
            </div>

            <div className="glass-card p-8 border-none bg-slate-900/[0.02] ring-1 ring-slate-900/5">
               <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <ArrowLeftRight className="w-4 h-4 text-brand-accent" />
                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('tax.breakdown')}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-primary bg-white px-3 py-1 rounded-full border border-slate-200">
                    {isInclusive 
                      ? `${formatCurrency(amount, currency)} / 1.${taxRate}`
                      : `${formatCurrency(amount, currency)} * ${taxRate}%`
                    }
                  </span>
               </div>
               <div className="flex gap-4 items-start border-t border-slate-200 pt-6">
                  <Info className="w-4 h-4 text-slate-400 mt-0.5" />
                  <p className="text-[11px] text-[var(--text-muted)] font-medium leading-relaxed italic">
                    {t('tax.disclaimer')}
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
