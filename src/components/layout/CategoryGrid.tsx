import { motion } from 'motion/react';
import { 
  Home, 
  Rocket, 
  Brain, 
  Leaf, 
  Cloud, 
  TrendingUp, 
  Heart, 
  Trophy, 
  Truck, 
  Gavel, 
  Clock, 
  Settings, 
  Megaphone, 
  Hammer, 
  Car, 
  GraduationCap, 
  Users, 
  Recycle, 
  Utensils, 
  Plane, 
  Navigation, 
  BarChart, 
  Video, 
  Gamepad2, 
  Coffee, 
  Factory, 
  Coins, 
  ShieldCheck, 
  Bot, 
  Scissors, 
  LineChart,
  Landmark,
  Globe,
  BarChart3,
  Compass,
  Atom,
  Zap,
  Scale,
  Package,
  ArrowRight
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { CALCULATOR_DIRECTORY } from '@/data/directory';

const CATEGORIES = [
  { id: 'mortgage', icon: Home },
  { id: 'saas', icon: Rocket },
  { id: 'ai', icon: Brain },
  { id: 'agri', icon: Leaf },
  { id: 'devops', icon: Cloud },
  { id: 'trading', icon: TrendingUp },
  { id: 'fitness', icon: Heart },
  { id: 'sports', icon: Trophy },
  { id: 'logistics', icon: Truck },
  { id: 'legal', icon: Gavel },
  { id: 'productivity', icon: Clock },
  { id: 'engineering', icon: Settings },
  { id: 'marketing', icon: Megaphone },
  { id: 'construction', icon: Hammer },
  { id: 'auto', icon: Car },
  { id: 'academic', icon: GraduationCap },
  { id: 'hr', icon: Users },
  { id: 'sustainability', icon: Recycle },
  { id: 'culinary', icon: Utensils },
  { id: 'travel', icon: Plane },
  { id: 'aviation', icon: Navigation },
  { id: 'stats', icon: BarChart },
  { id: 'media', icon: Video },
  { id: 'gaming', icon: Gamepad2 },
  { id: 'lifestyle', icon: Coffee },
  { id: 'manufacturing', icon: Factory },
  { id: 'web3', icon: Coins },
  { id: 'cybersecurity', icon: ShieldCheck },
  { id: 'agentic', icon: Bot },
  { id: 'craft', icon: Scissors },
  { id: 'stock', icon: LineChart },
  { id: 'banking', icon: Landmark },
  { id: 'forex', icon: Globe },
  { id: 'macro', icon: BarChart3 },
  { id: 'strategy', icon: Compass },
  { id: 'physics', icon: Atom },
  { id: 'optimization', icon: Zap },
  { id: 'costing', icon: Scale },
  { id: 'supply-chain', icon: Package },
];

export default function CategoryGrid() {
  const { t } = useTranslation();

  const getToolCount = (id: string) => {
    return CALCULATOR_DIRECTORY.find(suite => suite.id === id)?.tools.length || 0;
  };

  return (
    <section id="categories-grid" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-black text-[#1E4D2B] dark:text-[#F6B919] mb-4 uppercase">
          {t('categories.browse', 'Browse by Category')}
        </h2>
        <p className="text-lg text-[#7A8B7E] dark:text-slate-400 font-medium italic">
          {t('categories.subtitle', 'Jump straight to the calculators you need')}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, idx) => {
            const count = getToolCount(cat.id);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.02 }}
              >
                <Link
                  to={`/calculator/${cat.id}`}
                  className="group p-6 rounded-xl border border-[#CEDAD1] dark:border-slate-800 transition-all duration-300 flex flex-col items-center text-center hover:border-[#1E4D2B] dark:hover:border-[#F6B919] hover:shadow-xl h-full bg-[#FDFDFB] dark:bg-slate-900 block"
                >
                  <div className="w-16 h-16 bg-[#E8EDE9] dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#1E4D2B] dark:group-hover:bg-[#F6B919] group-hover:text-white transition-all duration-300">
                    <cat.icon className="w-8 h-8 text-[#1E4D2B] dark:text-[#F6B919] group-hover:text-white dark:group-hover:text-[#1E4D2B]" />
                  </div>
                  <h3 className="text-sm font-display font-black text-[#1E4D2B] dark:text-slate-100 mb-1 uppercase tracking-tight leading-tight group-hover:text-brand-primary dark:group-hover:text-[#F6B919]">
                    {t(`categories.${cat.id}`)}
                  </h3>
                  <span className="text-[10px] font-bold text-[#7A8B7E] dark:text-slate-500 uppercase">
                    {count} {t('common.calculators', 'calculators')}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-4">
           <button 
             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
             className="px-8 py-3 bg-[#1E4D2B] dark:bg-[#F6B919] text-white dark:text-[#1E4D2B] rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#2a6b3c] dark:hover:bg-yellow-400 transition-all flex items-center justify-center gap-2"
           >
             {t('common.browseAll', 'Return to Top Search')}
             <ArrowRight className="w-4 h-4" />
           </button>
           <a 
             href="mailto:support@calculatorsuite.com"
             className="px-8 py-3 border border-[#CEDAD1] dark:border-slate-800 rounded-md text-xs font-bold text-[#1E4D2B] dark:text-[#F6B919] uppercase tracking-widest hover:border-[#1E4D2B] dark:hover:border-[#F6B919] hover:bg-white dark:hover:bg-slate-800 transition-all flex items-center justify-center"
           >
             {t('common.orderForSite', 'Request Custom Calculator')}
           </a>
        </div>
      </div>
    </section>
  );
}
