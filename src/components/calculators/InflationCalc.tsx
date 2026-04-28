import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import SliderInput from '../ui/SliderInput';
import { calculateInflation } from '@/services/financeService';
import { formatCurrency, formatShortCurrency } from '@/lib/utils';
import { AlertTriangle } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation, Trans } from 'react-i18next';

export default function InflationCalc() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [currentExpenses, setCurrentExpenses] = useState(50000);
  const [rate, setRate] = useState(6);
  const [years, setYears] = useState(10);

  const futureValue = useMemo(() => calculateInflation(currentExpenses, rate, years), [currentExpenses, rate, years]);
  const purchasingPower = useMemo(() => currentExpenses / Math.pow(1 + rate / 100, years), [currentExpenses, rate, years]);

  const chartData = useMemo(() => {
    const data = [];
    for (let i = 0; i <= years; i+= Math.max(1, Math.floor(years/10))) {
        data.push({
            year: `${t('common.years').charAt(0)} ${i}`,
            [t('common.value')]: Math.round(calculateInflation(currentExpenses, rate, i)),
        });
    }
    return data;
  }, [currentExpenses, rate, years, t]);

  return (
    <section id="inflation" className="py-24 px-4 md:px-8 bg-[var(--bg-base)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-[var(--text-primary)]">{t('inflation.title')}</h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg">
             {t('inflation.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8">
              <SliderInput 
                label={t('inflation.monthly_expenses')}
                min={10000}
                max={1000000}
                step={5000}
                value={currentExpenses}
                prefix={symbol}
                onChange={setCurrentExpenses}
              />
              <SliderInput 
                label={t('inflation.inflation_rate')}
                min={1}
                max={15}
                step={0.5}
                value={rate}
                unit="%"
                onChange={setRate}
              />
              <SliderInput 
                label={t('inflation.years')}
                min={1}
                max={50}
                step={1}
                value={years}
                unit={` ${t('common.years').charAt(0)}`}
                onChange={setYears}
              />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <p className="text-sm text-amber-900 leading-relaxed">
                   <Trans 
                    i18nKey="inflation.impact_msg" 
                    values={{ 
                      rate, 
                      amount: formatCurrency(100000, currency),
                      reduced: formatCurrency(purchasingPower * (100000/currentExpenses), currency),
                      years
                    }}
                    components={{ strong: <strong /> }}
                   />
                </p>
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-sm">
                    <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">{t('inflation.future_cost')}</span>
                    <div className="text-4xl font-mono font-bold text-brand-primary mb-1">
                         {formatCurrency(futureValue, currency)}
                    </div>
                    <span className="text-xs font-bold text-[var(--text-secondary)] uppercase underline decoration-brand-secondary decoration-2">{t('common.years')} {years}</span>
                </div>
                
                <div className="bg-[var(--bg-inset)] rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">{t('inflation.power_loss')}</span>
                    <div className="text-4xl font-mono font-bold text-loss mb-1">
                         {Math.round((1 - (purchasingPower / currentExpenses)) * 100)}%
                    </div>
                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">{t('inflation.decreased_val')}</span>
                </div>
            </div>

            <div className="glass-card p-6 h-[300px]">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-6">{t('inflation.projection_title')}</h3>
                <ResponsiveContainer width="100%" height="90%">
                    <BarChart data={chartData}>
                         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                        <XAxis dataKey="year" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={(val) => formatShortCurrency(val, currency)} />
                        <Tooltip 
                            formatter={(value: number) => formatCurrency(value, currency)}
                            contentStyle={{ borderRadius: '12px', border: 'none', background: 'var(--bg-surface)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
                        />
                        <Bar dataKey={t('common.value')} radius={[4, 4, 0, 0]}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === chartData.length-1 ? '#1D9E75' : '#888780'} fillOpacity={0.6} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
