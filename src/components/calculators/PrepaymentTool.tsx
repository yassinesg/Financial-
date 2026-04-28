import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import SliderInput from '../ui/SliderInput';
import { calculateEMI } from '@/services/financeService';
import { formatCurrency, formatNumber, formatShortCurrency } from '@/lib/utils';
import { Zap } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

export default function PrepaymentTool() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [totalLoan, setTotalLoan] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [monthsPaid, setMonthsPaid] = useState(24);
  const [prepayAmount, setPrepayAmount] = useState(500000);

  const results = useMemo(() => {
    const emi = calculateEMI(totalLoan, rate, tenure);
    const r = rate / 100 / 12;
    
    const normalSchedule = [];
    let balance = totalLoan;
    for (let i = 0; i < tenure * 12; i++) {
      const interest = balance * r;
      const principal = emi - interest;
      balance = Math.max(0, balance - principal);
      normalSchedule.push(balance);
    }

    const prepaySchedule = [];
    let prepayBalance = totalLoan;
    let monthsRemaining = 0;
    let totalInterestPrepay = 0;

    for (let i = 0; i < tenure * 12; i++) {
        const interest = prepayBalance * r;
        totalInterestPrepay += interest;
        
        let principal = emi - interest;
        
        prepayBalance = Math.max(0, prepayBalance - principal);
        
        if (i === monthsPaid - 1) {
            prepayBalance = Math.max(0, prepayBalance - prepayAmount);
        }

        prepaySchedule.push(prepayBalance);
        
        if (prepayBalance > 0) monthsRemaining++;
    }

    const savedMonths = (tenure * 12) - monthsRemaining;
    const interestSaved = (emi * tenure * 12 - totalLoan) - totalInterestPrepay;

    return {
      interestSaved,
      savedMonths,
      normalSchedule,
      prepaySchedule
    };
  }, [totalLoan, rate, tenure, monthsPaid, prepayAmount]);

  const chartData = useMemo(() => {
    return Array.from({ length: tenure * 12 }, (_, i) => {
        if (i % 12 !== 0 && i !== tenure * 12 - 1) return null;
        return {
            month: `${t('common.years').charAt(0)} ${i/12}`,
            [t('prepayment.no_prepay')]: Math.round(results.normalSchedule[i] || 0),
            [t('prepayment.with_prepay')]: Math.round(results.prepaySchedule[i] || 0),
        };
    }).filter(Boolean);
  }, [results, tenure, t]);

  return (
    <section id="prepayment" className="py-24 px-4 md:px-8 bg-[var(--bg-base)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-[var(--text-primary)]">{t('prepayment.title')}</h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg">
            {t('prepayment.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8">
              <SliderInput 
                label={t('prepayment.original_loan')}
                min={100000}
                max={50000000}
                step={50000}
                value={totalLoan}
                prefix={symbol}
                onChange={setTotalLoan}
              />
              <SliderInput 
                label={t('prepayment.prepay_amount')}
                min={10000}
                max={5000000}
                step={10000}
                value={prepayAmount}
                prefix={symbol}
                onChange={setPrepayAmount}
              />
               <SliderInput 
                label={t('prepayment.months_paid')}
                min={0}
                max={tenure * 12}
                step={1}
                value={monthsPaid}
                unit={` ${t('common.months')}`}
                onChange={setMonthsPaid}
              />
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-brand-secondary text-white rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xl shadow-brand-secondary/20">
                    <span className="text-sm font-bold uppercase tracking-tight mb-1 opacity-80">{t('prepayment.interest_saved')}</span>
                    <div className="text-4xl font-mono font-bold mb-2">
                    {formatCurrency(results.interestSaved, currency)}
                    </div>
                    <Zap className="w-5 h-5 opacity-80" />
                </div>
                
                <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
                    <span className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-widest mb-1">{t('prepayment.tenure_reduced')}</span>
                    <div className="text-4xl font-mono font-bold text-brand-primary mb-1">
                         {results.savedMonths}
                    </div>
                    <span className="text-xs font-bold text-[var(--text-secondary)] uppercase">{t('common.months')} (~{Math.floor(results.savedMonths / 12)} {t('common.years')})</span>
                </div>
            </div>

            <div className="glass-card p-6 h-[350px]">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] mb-6">{t('prepayment.chart_title')}</h3>
                <ResponsiveContainer width="100%" height="90%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                        <XAxis dataKey="month" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={(val) => formatShortCurrency(val, currency)} />
                        <Tooltip 
                            formatter={(value: number) => formatCurrency(value, currency)}
                            contentStyle={{ borderRadius: '12px', border: 'none', background: 'var(--bg-surface)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
                        />
                        <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                        <Line type="monotone" dataKey={t('prepayment.no_prepay')} stroke="#EF9F27" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                        <Line type="monotone" dataKey={t('prepayment.with_prepay')} stroke="#1D9E75" strokeWidth={4} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
