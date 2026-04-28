import { useState } from 'react';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { calculateRetirement } from '@/services/financeService';
import { Target, TrendingUp, Compass } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { formatCurrency } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

export default function RetirementCalc() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [currentAge, setCurrentAge] = useState(25);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlyExpenses, setMonthlyExpenses] = useState(50000);
  const [inflation, setInflation] = useState(6);
  const [roi, setRoi] = useState(12);

  const results = calculateRetirement(
    currentAge,
    retirementAge,
    monthlyExpenses,
    inflation,
    roi,
    6 // post-retirement return
  );

  return (
    <section id="retirement" className="py-24 px-4 md:px-12 bg-[var(--bg-muted)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-primary)]">{t('retirement.title')}</h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-2xl text-lg font-medium">
            {t('retirement.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-10 bg-[var(--bg-surface)] border-none shadow-none ring-1 ring-[var(--border-subtle)]">
              <SliderInput label={t('retirement.label_current')} min={18} max={60} step={1} value={currentAge} unit={` ${t('common.years')}`} onChange={setCurrentAge} />
              <SliderInput label={t('retirement.label_retire')} min={currentAge + 1} max={75} step={1} value={retirementAge} unit={` ${t('common.years')}`} onChange={setRetirementAge} />
              <SliderInput label={t('retirement.label_expenses')} min={5000} max={500000} step={5000} value={monthlyExpenses} prefix={symbol} onChange={setMonthlyExpenses} />
              <SliderInput label={t('retirement.label_inflation')} min={1} max={15} step={0.5} value={inflation} unit="%" onChange={setInflation} />
              <SliderInput label={t('retirement.label_roi')} min={1} max={20} step={0.5} value={roi} unit="%" onChange={setRoi} />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResultCard 
                label={t('retirement.corpus_needed')} 
                value={results.corpusNeeded} 
                subValue={t('retirement.sustainability')} 
              />
              <div className="bg-brand-accent p-10 rounded-[2rem] text-white relative overflow-hidden shadow-2xl shadow-emerald-900/20">
                 <div className="relative z-10">
                   <div className="inline-flex px-3 py-1 bg-white/20 rounded-full mb-4 border border-white/10 uppercase tracking-[0.2em] text-[10px] font-bold">{t('retirement.monthly_sav')}</div>
                   <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                     {formatCurrency(results.monthlySavingsNeeded, currency)}
                   </h2>
                 </div>
                 <div className="absolute top-[-20px] right-[-20px] w-48 h-48 bg-white opacity-10 rounded-full blur-3xl" />
              </div>
            </div>

            <div className="glass-card p-10 border-none bg-brand-primary/[0.02] ring-1 ring-brand-primary/10">
              <div className="flex gap-8 items-start">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/5 flex items-center justify-center flex-shrink-0">
                  <Compass className="w-7 h-7 text-brand-primary" />
                </div>
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-[var(--text-primary)]">{t('retirement.nav_title')}</h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-medium">
                    {t('retirement.standard_living')} <span className="text-brand-primary font-bold">{formatCurrency(results.corpusNeeded, currency)}</span> {t('retirement.before_age')} {retirementAge}.
                    {t('retirement.monthly_sav')} <span className="text-brand-accent font-bold">{formatCurrency(results.monthlySavingsNeeded, currency)}</span> {t('common.monthly')} {t('retirement.verified_model')}.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-4 h-4 text-brand-accent" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">{t('retirement.verified_model')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
