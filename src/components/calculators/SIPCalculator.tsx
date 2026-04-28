import { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { calculateSIP } from '@/services/financeService';
import { formatCurrency } from '@/lib/utils';
import { Coins, Sparkles, TrendingUp } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

export default function SIPCalculator() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  const [stepUp, setStepUp] = useState(0);

  const totalValue = useMemo(() => calculateSIP(monthly, rate, years, stepUp), [monthly, rate, years, stepUp]);
  
  const totalInvested = useMemo(() => {
    let currentMonthly = monthly;
    let invested = 0;
    for (let i = 0; i < years; i++) {
      invested += currentMonthly * 12;
      currentMonthly *= (1 + stepUp / 100);
    }
    return invested;
  }, [monthly, years, stepUp]);

  const estimatedReturns = totalValue - totalInvested;

  const chartData = useMemo(() => {
    const data = [];
    for (let i = 0; i <= years; i++) {
        const val = calculateSIP(monthly, rate, i, stepUp);
        let investedAtYear = 0;
        let tempMonthly = monthly;
        for(let j=0; j<i; j++) {
            investedAtYear += tempMonthly * 12;
            tempMonthly *= (1 + stepUp / 100);
        }
        data.push({
            year: `${t('common.years').charAt(0)}${i}`,
            Value: Math.round(val),
            Invested: Math.round(investedAtYear),
        });
    }
    return data;
  }, [monthly, rate, years, stepUp, t]);

  return (
    <section id="sip" className="py-24 px-4 md:px-12 bg-[var(--bg-muted)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
              <Coins className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-primary)]">{t('sip.title')}</h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-2xl text-lg font-medium">
            {t('sip.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Inputs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card p-10 shadow-none border-border-subtle hover:border-brand-secondary/30">
              <SliderInput label={t('sip.monthly_inst')} min={500} max={500000} step={500} value={monthly} prefix={symbol} onChange={setMonthly} />
              <SliderInput label={t('sip.expected_return')} min={1} max={30} step={0.5} value={rate} unit="%" onChange={setRate} />
              <SliderInput label={t('sip.investment_period')} min={1} max={40} step={1} value={years} unit={` ${t('common.years')}`} onChange={setYears} />
              <SliderInput label={`${t('common.yearly')} (%)`} min={0} max={25} step={1} value={stepUp} unit="%" onChange={setStepUp} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <MetricCard label={t('sip.invested_amount')} value={totalInvested} />
              <MetricCard label={t('sip.estimated_returns')} value={estimatedReturns} highlight />
            </div>
          </div>

          {/* Results & Visuals */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <ResultCard 
              label={t('sip.total_value')} 
              value={totalValue} 
              subValue={`${t('common.horizon')}: ${years} ${t('common.years')}`} 
            />

            <div className="glass-card p-10 h-[450px]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-secondary" />
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">{t('sip.chart_title')}</h3>
                </div>
                <div className="flex gap-4">
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-brand-accent" />
                     <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wider">{t('common.value')}</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full border border-slate-300" />
                     <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wider">{t('sip.invested_amount')}</span>
                   </div>
                </div>
              </div>
              
              <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" opacity={0.5} />
                  <XAxis dataKey="year" fontSize={9} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                  <YAxis fontSize={9} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                  <Tooltip 
                    cursor={{ stroke: 'var(--border-subtle)', strokeWidth: 1 }}
                    formatter={(value: number) => formatCurrency(value, currency)}
                    contentStyle={{ borderRadius: '16px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', fontSize: '12px' }} 
                  />
                  <Area type="monotone" dataKey="Value" stroke="#10B981" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} animationDuration={1500} />
                  <Area type="monotone" dataKey="Invested" stroke="#94A3B8" strokeDasharray="3 3" fill="transparent" strokeWidth={1} />
                </AreaChart>
              </ResponsiveContainer>
              
              <div className="mt-6 flex items-center gap-4 p-4 bg-[var(--bg-muted)] rounded-2xl border border-[var(--border-subtle)]">
                 <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0" />
                 <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed font-semibold uppercase tracking-wider">
                   {t('emi.insight_title')}: <span className="text-brand-accent font-black">{(estimatedReturns / totalInvested * 100).toFixed(0)}%</span> {t('sip.estimated_returns')}
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
