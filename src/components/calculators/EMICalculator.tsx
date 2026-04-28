import { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { motion } from 'motion/react';
import SliderInput from '../ui/SliderInput';
import MetricCard, { ResultCard } from '../ui/MetricCard';
import { calculateEMI, buildAmortization } from '@/services/financeService';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, PieChart as PieIcon, BarChart3 } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

export default function EMICalculator() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const [amount, setAmount] = useState(2500000);
  const symbol = getSymbol();
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const emi = useMemo(() => calculateEMI(amount, rate, tenure), [amount, rate, tenure]);
  const totalPayable = emi * tenure * 12;
  const totalInterest = totalPayable - amount;
  const interestRatio = (totalInterest / totalPayable) * 100;

  const chartData = [
    { name: t('common.principal'), value: amount, color: '#10B981' },
    { name: t('common.interest'), value: totalInterest, color: '#334155' },
  ];

  const amortization = useMemo(() => buildAmortization(amount, rate, tenure), [amount, rate, tenure]);
  
  const yearlyData = useMemo(() => {
    const data = [];
    for (let i = 0; i < tenure; i++) {
      const yearMonths = amortization.slice(i * 12, (i + 1) * 12);
      const principal = yearMonths.reduce((acc, curr) => acc + curr.principal, 0);
      const interest = yearMonths.reduce((acc, curr) => acc + curr.interest, 0);
      data.push({
        year: `Y${i + 1}`,
        Principal: Math.round(principal),
        Interest: Math.round(interest),
      });
    }
    return data;
  }, [amortization, tenure]);

  return (
    <section id="emi" className="py-24 px-4 md:px-12 bg-[var(--bg-base)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-primary)]">{t('emi.title')}</h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-2xl text-lg font-medium">
            {t('emi.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Inputs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card p-10 bg-[var(--bg-muted)] border-none">
              <SliderInput label={t('emi.label_principal')} min={50000} max={50000000} step={10000} value={amount} prefix={symbol} onChange={setAmount} />
              <SliderInput label={t('emi.label_rate')} min={1} max={30} step={0.1} value={rate} unit="%" onChange={setRate} />
              <SliderInput label={t('emi.label_tenure')} min={1} max={30} step={1} value={tenure} unit={` ${t('common.years')}`} onChange={setTenure} />
            </div>
          </div>

          {/* Results & Visuals */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResultCard 
                label={t('emi.result_emi')} 
                value={emi} 
                subValue={`${t('emi.result_sub')} (${tenure * 12})`} 
              />
              
              <MetricCard label={t('common.principal')} value={amount} />
              <MetricCard label={t('emi.metric_interest')} value={totalInterest} highlight />
              <MetricCard label={t('emi.metric_exposure')} value={totalPayable} />
              <MetricCard label={t('emi.metric_ratio')} value={interestRatio} isCurrency={false} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass-card p-8 flex items-center gap-8">
                <div className="relative w-28 h-28 flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={50}
                        paddingAngle={4}
                        dataKey="value"
                        animationDuration={800}
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PieIcon className="w-5 h-5 text-[var(--text-muted)] opacity-40" />
                  </div>
                </div>
                
                <div className="flex-1 space-y-3">
                   <div className="flex items-center justify-between">
                     <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('common.principal')}</span>
                     <span className="text-sm font-mono font-bold text-brand-accent">{Math.round(100 - interestRatio)}%</span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('common.interest')}</span>
                     <span className="text-sm font-mono font-bold text-[var(--text-primary)]">{Math.round(interestRatio)}%</span>
                   </div>
                </div>
              </div>

              <div className="glass-card p-8 flex flex-col justify-center">
                 <h4 className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] mb-3">{t('emi.insight_title')}</h4>
                 <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
                   {t('emi.insight_desc', 'Strategic allocation engine is active and verifying your repayment schedule.')}
                 </p>
              </div>
            </div>

            <div className="glass-card p-8 h-[400px]">
              <div className="flex items-center gap-2 mb-8">
                <BarChart3 className="w-4 h-4 text-brand-accent" />
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">{t('emi.chart_title')}</h3>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={yearlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" opacity={0.5} />
                  <XAxis dataKey="year" fontSize={9} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                  <YAxis fontSize={9} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                  <Tooltip 
                    cursor={{ fill: 'var(--bg-muted)', opacity: 0.4 }}
                    formatter={(value: number) => formatCurrency(value, currency)}
                    contentStyle={{ borderRadius: '16px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', fontSize: '12px' }} 
                  />
                  <Bar dataKey="Principal" fill="#10B981" radius={[2, 2, 0, 0]} barSize={24} />
                  <Bar dataKey="Interest" fill="#334155" radius={[2, 2, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
