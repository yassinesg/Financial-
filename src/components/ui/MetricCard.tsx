import { motion, useSpring } from 'motion/react';
import { useEffect } from 'react';
import { formatCurrency, formatShortCurrency } from '@/lib/utils';
import { useSettingsStore } from '@/store/useSettingsStore';

interface MetricCardProps {
  label: string;
  value: number;
  highlight?: boolean;
  prefix?: string;
  isCurrency?: boolean;
}

export default function MetricCard({ label, value, highlight, isCurrency = true }: MetricCardProps) {
  const { currency } = useSettingsStore();
  const springValue = useSpring(0, { stiffness: 60, damping: 20 });
  
  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  return (
    <div className="glass-card p-6 flex flex-col gap-1 hover:border-brand-accent/50 transition-all">
      <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-[0.2em]">{label}</span>
      <motion.span className={`text-2xl font-display font-semibold ${highlight ? 'text-brand-accent' : 'text-[var(--text-primary)]'}`}>
        {isCurrency ? formatShortCurrency(value, currency) : value.toLocaleString()}
      </motion.span>
    </div>
  );
}

interface ResultCardProps {
  label: string;
  value: number;
  subValue?: string;
  secondaryLabel?: string;
  secondaryValue?: number;
}

export function ResultCard({ label, value, subValue }: ResultCardProps) {
  const { currency } = useSettingsStore();
  return (
    <div className="col-span-full md:col-span-2 bg-[var(--color-brand-primary)] p-10 rounded-[2rem] text-white relative overflow-hidden shadow-2xl shadow-slate-900/40">
      <div className="relative z-10">
        <div className="inline-flex px-3 py-1 bg-white/10 rounded-full mb-4 border border-white/10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">{label}</p>
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight tracking-tight">
          {formatCurrency(value, currency)}
        </h2>
        {subValue && (
          <div className="mt-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <p className="text-xs text-white/60 font-medium tracking-wide uppercase">{subValue}</p>
          </div>
        )}
      </div>
      
      {/* Precision Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10" style={{ 
        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
        backgroundSize: '24px 24px' 
      }} />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-accent opacity-20 rounded-full blur-[100px]" />
    </div>
  );
}
