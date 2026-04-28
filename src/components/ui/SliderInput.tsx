import { motion } from 'motion/react';
import { formatNumber } from '@/lib/utils';

interface SliderInputProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  unit?: string;
  prefix?: string;
  onChange: (value: number) => void;
}

export default function SliderInput({
  label,
  min,
  max,
  step = 1,
  value,
  unit = '',
  prefix = '',
  onChange,
}: SliderInputProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-4 w-full mb-8">
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.15em]">
          {label}
        </label>
        <div className="flex items-center gap-1 bg-[var(--bg-muted)] pl-2 pr-0.5 py-0.5 rounded-lg border border-[var(--border-subtle)] focus-within:border-brand-accent transition-all shadow-inner">
          {prefix && <span className="text-[10px] font-bold text-[var(--text-muted)] opacity-60">{prefix}</span>}
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-20 bg-transparent text-right font-mono text-sm font-bold text-brand-primary focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none py-1"
          />
          {unit && <span className="text-[10px] font-bold text-[var(--text-muted)] opacity-60 mr-1.5">{unit}</span>}
        </div>
      </div>

      <div className="relative h-6 flex items-center group">
        {/* Track Background */}
        <div className="absolute w-full h-1 bg-[var(--bg-inset)] rounded-full overflow-hidden">
          {/* Active Track */}
          <motion.div
            className="h-full bg-brand-accent"
            animate={{ width: `${percentage}%` }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          />
        </div>

        {/* Input Range */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />

        {/* Custom Thumb */}
        <motion.div
          animate={{ left: `${percentage}%` }}
          transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
          className="absolute w-5 h-5 bg-white border-2 border-brand-accent rounded-full shadow-lg shadow-brand-accent/20 pointer-events-none transform -translate-x-1/2 z-20 group-active:scale-125 transition-transform"
        />
      </div>

      <div className="flex items-center justify-between text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-widest opacity-50">
        <span>{prefix}{formatNumber(min)}{unit}</span>
        <span>{prefix}{formatNumber(max)}{unit}</span>
      </div>
    </div>
  );
}
