import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { calculateEMI } from '@/services/financeService';
import { formatCurrency, cn } from '@/lib/utils';
import { Plus, Trash2, Trophy, ArrowLeftRight } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';

interface Loan {
  id: string;
  lender: string;
  amount: number;
  rate: number;
  tenure: number;
}

export default function LoanComparison() {
  const { currency, getSymbol } = useSettingsStore();
  const { t } = useTranslation();
  const symbol = getSymbol();
  const [loans, setLoans] = useState<Loan[]>([
    { id: '1', lender: t('compare.def_lender_1'), amount: 2500000, rate: 8.5, tenure: 20 },
    { id: '2', lender: t('compare.def_lender_2'), amount: 2500000, rate: 8.2, tenure: 20 },
  ]);

  const results = useMemo(() => {
    return loans.map(loan => {
      const emi = calculateEMI(loan.amount, loan.rate, loan.tenure);
      const totalPayable = emi * loan.tenure * 12;
      const totalInterest = totalPayable - loan.amount;
      return { ...loan, emi, totalPayable, totalInterest };
    });
  }, [loans]);

  const winnerId = useMemo(() => {
    if (results.length === 0) return null;
    return results.reduce((prev, curr) => (prev.totalPayable < curr.totalPayable ? prev : curr)).id;
  }, [results]);

  const chartData = results.map(r => ({
    name: r.lender || t('compare.lender_placeholder'),
    'Total Interest': Math.round(r.totalInterest),
    id: r.id
  }));

  const addLoan = () => {
    if (loans.length >= 3) return;
    const newLoan: Loan = {
      id: Math.random().toString(36).substr(2, 9),
      lender: `${t('compare.def_lender_3')} ${loans.length + 1}`,
      amount: loans[0]?.amount || 2500000,
      rate: 9,
      tenure: 20
    };
    setLoans([...loans, newLoan]);
  };

  const removeLoan = (id: string) => {
    if (loans.length <= 1) return;
    setLoans(loans.filter(l => l.id !== id));
  };

  const updateLoan = (id: string, field: keyof Loan, value: any) => {
    setLoans(loans.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  return (
    <section id="compare" className="py-24 px-4 md:px-12 bg-[var(--bg-base)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-900/10 flex items-center justify-center text-slate-900">
                <ArrowLeftRight className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-primary)]">{t('compare.title')}</h2>
            </div>
            <p className="text-[var(--text-secondary)] max-w-2xl text-lg font-medium">
              {t('compare.desc')}
            </p>
          </div>
          <button 
            onClick={addLoan}
            disabled={loans.length >= 3}
            className="flex items-center gap-3 bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-primary/90 transition-all shadow-xl shadow-slate-900/10 active:scale-95"
          >
            <Plus className="w-5 h-5" /> {t('compare.add_loan')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <AnimatePresence mode="popLayout">
            {results.map((loan) => (
              <motion.div
                key={loan.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={cn(
                  "glass-card p-10 relative border-none ring-1 transition-all duration-500",
                  winnerId === loan.id ? "ring-brand-accent/50 bg-brand-accent/[0.02] shadow-2xl shadow-emerald-900/5" : "ring-slate-200"
                )}
              >
                {winnerId === loan.id && (
                  <div className="absolute -top-3 left-10 bg-brand-accent text-white text-[10px] font-black px-4 py-1.5 rounded-full flex items-center gap-2 uppercase tracking-[0.2em] shadow-xl">
                    <Trophy className="w-3.5 h-3.5" /> {t('compare.winner_badge')}
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-8">
                  <input
                    type="text"
                    value={loan.lender}
                    onChange={(e) => updateLoan(loan.id, 'lender', e.target.value)}
                    className="bg-transparent border-none text-xl font-bold font-display focus:ring-0 w-full p-0 text-[var(--text-primary)]"
                  />
                  {loans.length > 1 && (
                    <button onClick={() => removeLoan(loan.id)} className="text-slate-300 hover:text-red-500 transition-colors p-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-8">
                  <div>
                    <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-3">{t('common.principal')}</label>
                    <div className="flex items-center gap-2 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-100 focus-within:border-brand-accent transition-all">
                       <span className="text-xs font-bold text-slate-400">{symbol}</span>
                       <input 
                         type="number" 
                         value={loan.amount}
                         onChange={(e) => updateLoan(loan.id, 'amount', Number(e.target.value))}
                         className="w-full bg-transparent border-none rounded-none font-mono font-bold text-base p-0 focus:ring-0"
                       />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-3">{t('common.rate')} (%)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={loan.rate}
                        onChange={(e) => updateLoan(loan.id, 'rate', Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl font-mono font-bold text-base px-4 py-3 focus:border-brand-accent focus:ring-0 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-3">{t('common.horizon')} ({t('common.years').charAt(0)})</label>
                      <input 
                        type="number" 
                        value={loan.tenure}
                        onChange={(e) => updateLoan(loan.id, 'tenure', Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl font-mono font-bold text-base px-4 py-3 focus:border-brand-accent focus:ring-0 transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-8 border-t border-slate-100 space-y-5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('common.installment')}</span>
                      <span className={cn("text-lg font-display font-bold", winnerId === loan.id ? "text-brand-accent" : "text-slate-900")}>{formatCurrency(loan.emi, currency)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('common.interest')}</span>
                      <span className="text-sm font-mono font-bold text-slate-600">{formatCurrency(loan.totalInterest, currency)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('common.exposure')}</span>
                      <span className="text-sm font-mono font-bold text-slate-600">{formatCurrency(loan.totalPayable, currency)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="glass-card p-10 ring-1 ring-slate-200 shadow-none border-none">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-10 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
              {t('compare.cost_delta')}
            </h3>
            <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 40 }}>
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" fontSize={10} axisLine={false} tickLine={false} tick={{ fontStyle: 'Inter', fontWeight: 600, fill: 'var(--text-secondary)' }} />
                        <Tooltip 
                            cursor={{ fill: 'var(--bg-muted)', opacity: 0.4 }}
                            formatter={(value: number) => formatCurrency(value, currency)}
                            contentStyle={{ borderRadius: '16px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', fontSize: '12px' }} 
                        />
                        <Bar dataKey="Total Interest" radius={[0, 4, 4, 0]} barSize={32}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.id === winnerId ? '#10B981' : '#334155'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </section>
  );
}
