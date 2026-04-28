import { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { calculateCompound } from '@/services/financeService';
import { formatCurrency, formatShortCurrency } from '@/lib/utils';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

export default function CompoundInterest() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(10);
  const [monthly, setMonthly] = useState(5000);

  const finalAmount = useMemo(() => calculateCompound(principal, rate, 12, years, monthly), [principal, rate, years, monthly]);
  const totalInvested = principal + (monthly * years * 12);
  const totalInterest = finalAmount - totalInvested;

  const chartData = useMemo(() => {
    const data = [];
    for (let i = 0; i <= years; i++) {
        const value = calculateCompound(principal, rate, 12, i, monthly);
        const invested = principal + (monthly * i * 12);
        data.push({
            year: `${t('common.years').charAt(0)} ${i}`,
            [t('common.value')]: Math.round(value),
            [t('common.principal')]: Math.round(invested),
        });
    }
    return data;
  }, [principal, rate, years, monthly, t]);

  return (
    <section id="compound" className="py-24 px-4 md:px-8 bg-[var(--bg-muted)]">
      <div className="max-w-7xl mx-auto">
         <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-[var(--text-primary)]">{t('compound.title')}</h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg">
             {t('compound.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8">
              <SliderInput label={t('compound.initial_deposit')} min={1000} max={5000000} step={1000} value={principal} prefix={symbol} onChange={setPrincipal} />
              <SliderInput label={t('compound.monthly_additus')} min={0} max={500000} step={500} value={monthly} prefix={symbol} onChange={setMonthly} />
              <SliderInput label={t('common.rate')} min={1} max={30} step={0.5} value={rate} unit="%" onChange={setRate} />
              <SliderInput label={t('compound.years')} min={1} max={50} step={1} value={years} unit={` ${t('common.years').charAt(0)}`} onChange={setYears} />
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ResultCard label={t('compound.total_wealth')} value={finalAmount} subValue={`${t('common.ratio')}: ${(finalAmount / totalInvested).toFixed(2)}x`} />
              <div className="grid grid-cols-2 gap-4">
                  <MetricCard label={t('compound.initial_invested')} value={totalInvested} />
                  <MetricCard label={t('compound.total_interest')} value={totalInterest} highlight />
              </div>
            </div>

            <div className="glass-card p-6 h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="compValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#1D9E75" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#1D9E75" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                        <XAxis dataKey="year" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={(val) => formatShortCurrency(val, currency)} />
                        <Tooltip 
                            formatter={(value: number) => formatCurrency(value, currency)}
                            contentStyle={{ borderRadius: '12px', border: 'none', background: 'var(--bg-surface)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
                        />
                        <Area type="monotone" dataKey={t('common.value')} stroke="#1D9E75" fill="url(#compValue)" strokeWidth={3} />
                        <Area type="monotone" dataKey={t('common.principal')} stroke="#888780" strokeDasharray="4 4" fill="transparent" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
