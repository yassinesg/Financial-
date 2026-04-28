import { useState, useMemo } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Radar as RadarComponent } from 'recharts';
import SliderInput from '../ui/SliderInput';
import { cn } from '@/lib/utils';
import { ShieldCheck, TrendingUp, Wallet, CreditCard } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FinancialHealth() {
  const { t } = useTranslation();
  const [savingsRate, setSavingsRate] = useState(20);
  const [debtRatio, setDebtRatio] = useState(30);
  const [emergencyFund, setEmergencyFund] = useState(3);
  const [insurance, setInsurance] = useState(1);
  const [investRate, setInvestRate] = useState(10);

  const score = useMemo(() => {
    let s = 0;
    s += Math.min(25, (savingsRate / 20) * 25);
    s += Math.max(0, 25 - (debtRatio / 50) * 25);
    s += Math.min(20, (emergencyFund / 6) * 20);
    s += insurance * 15;
    s += Math.min(15, (investRate / 15) * 15);
    return Math.round(s);
  }, [savingsRate, debtRatio, emergencyFund, insurance, investRate]);

  const radarData = [
    { subject: t('health.radar.savings'), A: savingsRate * 5, full: 100 },
    { subject: t('health.radar.debt'), A: (100 - debtRatio * 2), full: 100 },
    { subject: t('health.radar.emergency'), A: (emergencyFund / 6) * 100, full: 100 },
    { subject: t('health.radar.insurance'), A: insurance * 100, full: 100 },
    { subject: t('health.radar.investments'), A: (investRate / 15) * 100, full: 100 },
  ];

  const getScoreColor = () => {
    if (score >= 80) return 'text-brand-primary border-brand-primary';
    if (score >= 60) return 'text-brand-secondary border-brand-secondary';
    return 'text-loss border-loss';
  };

  return (
    <section id="health" className="py-24 px-4 md:px-8 bg-[var(--bg-muted)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-[var(--text-primary)]">{t('health.title')}</h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg">
             {t('health.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-card p-8">
              <SliderInput label={t('health.savings_rate')} min={0} max={100} step={1} value={savingsRate} unit="%" onChange={setSavingsRate} />
              <SliderInput label={t('health.debt_income')} min={0} max={100} step={1} value={debtRatio} unit="%" onChange={setDebtRatio} />
              <SliderInput label={t('health.emergency_fund')} min={0} max={12} step={0.5} value={emergencyFund} unit={` ${t('common.months')}`} onChange={setEmergencyFund} />
              <SliderInput label={t('health.invest_rate')} min={0} max={50} step={1} value={investRate} unit="%" onChange={setInvestRate} />
              
              <div className="flex items-center justify-between p-4 bg-[var(--bg-inset)] rounded-xl mt-4">
                  <div className="flex items-center gap-3">
                      <ShieldCheck className={cn("w-5 h-5", insurance ? "text-brand-primary" : "text-[var(--text-muted)]")} />
                      <span className="text-sm font-bold">{t('health.insurance_label')}</span>
                  </div>
                  <button 
                    onClick={() => setInsurance(insurance ? 0 : 1)}
                    className={cn(
                        "w-12 h-6 rounded-full transition-all relative",
                        insurance ? "bg-brand-primary" : "bg-[var(--text-muted)]"
                    )}
                  >
                        <div className={cn(
                            "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                            insurance ? "right-1" : "left-1"
                        )} />
                  </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
                    <div className={cn(
                        "w-40 h-40 rounded-full border-8 flex items-center justify-center mb-4 transition-all duration-700",
                        getScoreColor()
                    )}>
                        <span className="text-6xl font-mono font-bold">{score}</span>
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)]">{t('health.score_title')}</span>
                </div>

                <div className="glass-card p-4 overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                       <TrendingUp className="w-32 h-32" />
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                            <PolarGrid stroke="var(--border-subtle)" />
                            <PolarAngleAxis dataKey="subject" fontSize={8} tick={{ fontWeight: 'bold' }} />
                            <RadarComponent
                                name="Health"
                                dataKey="A"
                                stroke="#1D9E75"
                                fill="#1D9E75"
                                fillOpacity={0.6}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold">{t('health.recommendations')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 bg-[var(--bg-surface)] rounded-2xl shadow-sm border border-[var(--border-subtle)] flex items-start gap-4">
                        <Wallet className="w-5 h-5 text-brand-primary flex-shrink-0" />
                        <div>
                            <p className="text-sm font-bold mb-1">{t('health.savings_strat')}</p>
                            <p className="text-xs text-[var(--text-secondary)] font-medium">
                                {savingsRate < 20 ? t('health.savings_low') : t('health.savings_high')}
                            </p>
                        </div>
                    </div>
                    <div className="p-6 bg-[var(--bg-surface)] rounded-2xl shadow-sm border border-[var(--border-subtle)] flex items-start gap-4">
                        <CreditCard className="w-5 h-5 text-brand-secondary flex-shrink-0" />
                        <div>
                            <p className="text-sm font-bold mb-1">{t('health.debt_mgmt')}</p>
                            <p className="text-xs text-[var(--text-secondary)] font-medium">
                                {debtRatio > 40 ? t('health.debt_high') : t('health.debt_low')}
                            </p>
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
