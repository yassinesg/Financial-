import { useState } from 'react';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { calculateFD } from '@/services/financeService';
import { Wallet, ShieldCheck, Info } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

export default function FDCalculator() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);

  const results = calculateFD(principal, rate, years);

  return (
    <section id="fd" className="py-24 px-4 md:px-12 bg-[var(--bg-base)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-900/10 flex items-center justify-center text-slate-900">
              <Wallet className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-primary)]">{t('fd.title')}</h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-2xl text-lg font-medium">
            {t('fd.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-10 bg-[var(--bg-muted)] border-none">
              <SliderInput label={t('fd.deposit_amount')} min={1000} max={10000000} step={5000} value={principal} prefix={symbol} onChange={setPrincipal} />
              <SliderInput label={t('fd.interest_rate')} min={1} max={15} step={0.1} value={rate} unit="%" onChange={setRate} />
              <SliderInput label={t('fd.lock_in')} min={1} max={25} step={1} value={years} unit={` ${t('common.years')}`} onChange={setYears} />
              
              <div className="mt-8 flex items-center gap-3 p-4 bg-white rounded-2xl border border-[var(--border-subtle)]">
                <ShieldCheck className="w-5 h-5 text-brand-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">{t('fd.protection')}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResultCard 
                label={t('fd.maturity_value')} 
                value={results.maturityAmount} 
                subValue={`${t('fd.terminal_value')} ${years} ${t('common.years')}`} 
              />
              <MetricCard label={t('fd.aggregate_profit')} value={results.interestGained} highlight />
              <MetricCard label={t('fd.initial_exposure')} value={principal} />
            </div>

            <div className="glass-card p-6 bg-slate-900/[0.02] border border-slate-900/5 flex gap-4 items-start">
              <Info className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[var(--text-muted)] leading-relaxed font-medium">
                {t('fd.standard_proj')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
