import { ChevronRight, Calculator, Landmark, ShieldCheck, Activity, TrendingUp, PieChart, Wallet, Rocket } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Hero() {
  const { t } = useTranslation();

  const quickLinks = [
    { label: 'Mortgage', icon: Calculator, href: '/calculator/mortgage?tool=fixed-rate' },
    { label: 'Tax', icon: Wallet, href: '/calculator/legal?tool=income-tax' },
    { label: 'Investment', icon: TrendingUp, href: '/calculator/trading?tool=compound' },
    { label: 'EMI', icon: Landmark, href: '/calculator/banking?tool=emi-bank' },
    { label: 'SaaS Metrics', icon: Rocket, href: '/calculator/saas?tool=mrr' },
  ];

  const stats = [
    { label: '400+', sub: 'Calculators' },
    { label: 'ISO', sub: 'Precision' },
    { label: '100%', sub: 'Accurate' },
  ];

  return (
    <section className="relative pt-44 pb-20 overflow-hidden bg-[#FDFDFB] dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-[5.5rem] font-display font-black text-[#1E4D2B] dark:text-slate-100 leading-[0.95] mb-8 text-balance uppercase italic">
              Professional <br />
              <span className="text-[#F6B919]">Calculators</span> <br />
              for Experts
            </h1>
            
            <p className="text-lg text-[#4A5D4E] dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
              Industrial grade precision for finance, engineering, science and business strategy. From multi-million dollar mortgages to quantum physics metrics.
            </p>

            <div className="flex flex-wrap gap-3 mb-16">
              {quickLinks.map((link, idx) => (
                <Link 
                  key={idx}
                  to={link.href}
                  className="px-5 py-2.5 bg-white dark:bg-slate-900 border border-[#CEDAD1] dark:border-slate-800 rounded-full text-xs font-bold text-[#1E4D2B] dark:text-[#F6B919] flex items-center gap-2 hover:bg-[#F1F5F2] dark:hover:bg-slate-800 hover:border-[#1E4D2B] dark:hover:border-[#F6B919] transition-all shadow-sm active:scale-95"
                >
                  <link.icon className="w-3.5 h-3.5" />
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex gap-12 border-t border-[#CEDAD1] dark:border-slate-800 pt-10">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-3xl font-black text-[#1E4D2B] dark:text-[#F6B919]">{stat.label}</span>
                  <span className="text-xs font-bold text-[#7A8B7E] dark:text-slate-500 uppercase tracking-wider">{stat.sub}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Circular Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-center relative"
          >
            <div className="w-[450px] h-[450px] bg-[#E8EDE9] dark:bg-slate-900 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-2xl relative">
              {/* Circular items like the calculators in the image */}
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-24 h-40 bg-[#1E4D2B] dark:bg-[#F6B919] rounded-xl flex flex-col items-center justify-between p-4 shadow-xl border-4 border-[#2D6A4F] dark:border-[#1E4D2B]"
                  style={{
                    transform: `rotate(${i * 60}deg) translateY(-180px) rotate(-${i * 60}deg)`
                  }}
                >
                   <div className="w-full h-8 bg-black/10 dark:bg-[#1E4D2B]/10 rounded-md" />
                   <div className="grid grid-cols-3 gap-1.5 w-full">
                      {[...Array(9)].map((_, j) => (
                        <div key={j} className="w-3 h-3 bg-[#F6B919] dark:bg-[#1E4D2B] rounded-full opacity-60" />
                      ))}
                   </div>
                   <div className="text-[#F6B919] dark:text-[#1E4D2B] font-black text-lg">$$$</div>
                </div>
              ))}
              <ShieldCheck className="w-32 h-32 text-[#1E4D2B] dark:text-[#F6B919] opacity-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

