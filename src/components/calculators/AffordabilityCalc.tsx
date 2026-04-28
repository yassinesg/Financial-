import { useState, useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { calculateEMI } from '@/services/financeService';
import { formatCurrency, formatShortCurrency } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

export default function AffordabilityCalc() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [income, setIncome] = useState(150000);
  const [expenses, setExpenses] = useState(40000);
  const [existingEMI, setExistingEMI] = useState(15000);
  const [tenure, setTenure] = useState(20);
  const [rate, setRate] = useState(8.5);

  const safeEMILimitPercent = 40; 
  const safeEMI = useMemo(() => {
    return Math.max(0, (income * (safeEMILimitPercent / 100)) - existingEMI);
  }, [income, existingEMI]);

  const maxLoan = useMemo(() => {
    const r = rate / 100 / 12;
    const n = tenure * 12;
    if (r === 0) return safeEMI * n;
    return safeEMI / ((r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }, [safeEMI, rate, tenure]);

  const foir = ((existingEMI + safeEMI) / income) * 100;

  const foirColor = foir <= 40 ? '#1D9E75' : foir <= 50 ? '#EF9F27' : '#D85A30';

  const getFoirStatus = () => {
    if (foir <= 40) return t('affordability.healthy');
    if (foir <= 50) return t('affordability.moderate');
    return t('affordability.over');
  };

  const getAdvice = () => {
    if (foir <= 40) return t('affordability.adv_healthy');
    if (foir <= 50) return t('affordability.adv_moderate');
    return t('affordability.adv_over');
  };

  return (
    <section id="affordability" className="py-24 px-4 md:px-8 bg-[var(--bg-muted)]">
      <div className="max-w-7xl auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-[var(--text-primary)]">{t('affordability.title')}</h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg">
            {t('affordability.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8">
              <SliderInput 
                label={t('affordability.income')}
                min={20000}
                max={1000000}
                step={5000}
                value={income}
                prefix={symbol}
                onChange={setIncome}
              />
              <SliderInput 
                label={t('affordability.existing_emi')}
                min={0}
                max={200000}
                step={1000}
                value={existingEMI}
                prefix={symbol}
                onChange={setExistingEMI}
              />
               <SliderInput 
                label={t('affordability.tenure')}
                min={1}
                max={30}
                step={1}
                value={tenure}
                unit={` ${t('common.years')}`}
                onChange={setTenure}
              />
              <SliderInput 
                label={t('affordability.rate')}
                min={1}
                max={20}
                step={0.1}
                value={rate}
                unit="%"
                onChange={setRate}
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-brand-primary text-white rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xl shadow-brand-primary/20">
                <span className="text-sm font-bold uppercase tracking-tight mb-2 opacity-80">{t('affordability.max_loan')}</span>
                <div className="text-4xl md:text-5xl font-mono font-bold mb-2">
                  {formatShortCurrency(maxLoan, currency)}
                </div>
                <span className="text-sm font-medium opacity-80 italic">{t('affordability.monthly_cap')}: {formatCurrency(safeEMI, currency)}/{t('common.monthly').charAt(0)}</span>
              </div>
              
              <div className="glass-card p-8 flex flex-col items-center justify-center">
                 <div className="relative w-32 h-32 mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="56" fill="none" stroke="var(--bg-inset)" strokeWidth="12" />
                        <circle 
                            cx="64" cy="64" r="56" fill="none" 
                            stroke={foirColor} strokeWidth="12" 
                            strokeDasharray={2 * Math.PI * 56} 
                            strokeDashoffset={(2 * Math.PI * 56) * (1 - Math.min(foir, 100) / 100)}
                            className="transition-all duration-1000 ease-out"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-mono font-bold" style={{ color: foirColor }}>{Math.round(foir)}%</span>
                        <span className="text-[8px] font-bold text-[var(--text-muted)] uppercase tracking-widest">FOIR</span>
                    </div>
                 </div>
                 <div className="text-center">
                    <span className="text-sm font-bold block mb-1">
                        {getFoirStatus()}
                    </span>
                    <p className="text-xs text-[var(--text-muted)]">Fixed Obligation to Income Ratio</p>
                 </div>
              </div>
            </div>

            <div className="glass-card p-8 bg-[var(--bg-surface)]">
                <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-brand-primary/10">
                        <AlertCircle className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-2">{t('affordability.adv_title')}</h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            {getAdvice()}
                        </p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
