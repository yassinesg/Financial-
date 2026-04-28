import React, { useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import EMICalculator from '../components/calculators/EMICalculator';
import SIPCalculator from '../components/calculators/SIPCalculator';
import FDCalculator from '../components/calculators/FDCalculator';
import RetirementCalc from '../components/calculators/RetirementCalc';
import LoanComparison from '../components/calculators/LoanComparison';
import AffordabilityCalc from '../components/calculators/AffordabilityCalc';
import PrepaymentTool from '../components/calculators/PrepaymentTool';
import CompoundInterest from '../components/calculators/CompoundInterest';
import InflationCalc from '../components/calculators/InflationCalc';
import FinancialHealth from '../components/calculators/FinancialHealth';
import TaxCalculator from '../components/calculators/TaxCalculator';
import UniversalCalculator from '../components/calculators/UniversalCalculator';
import { ChevronLeft, Calculator as CalcIcon, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { CALCULATOR_DIRECTORY } from '../data/directory';

const COMPONENT_MAP: Record<string, React.ComponentType> = {
  mortgage: EMICalculator,
  sip: SIPCalculator,
  fd: FDCalculator,
  retirement: RetirementCalc,
  compare: LoanComparison,
  affordability: AffordabilityCalc,
  prepayment: PrepaymentTool,
  compound: CompoundInterest,
  inflation: InflationCalc,
  health: FinancialHealth,
  tax: TaxCalculator,
};

export default function CalculatorPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedToolId = searchParams.get('tool');
  
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const Calculator = id ? COMPONENT_MAP[id] : null;
  const suite = id ? CALCULATOR_DIRECTORY.find(s => s.id === id) : null;
  const selectedTool = suite?.tools.find(t => t.id === selectedToolId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id, selectedToolId]);

  if (!Calculator && !suite) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-display font-black text-[#1E4D2B] mb-4">Calculator Not Found</h1>
        <Link to="/" className="text-[#F6B919] font-bold hover:underline">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 pb-20 bg-[#FDFDFB]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="mb-8 flex items-center gap-4"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-[#7A8B7E] hover:text-[#1E4D2B] font-bold text-sm uppercase tracking-widest transition-colors">
            <ChevronLeft className="w-4 h-4" />
            {t('nav.back', 'Back to Library')}
          </Link>
          
          {selectedToolId && (
            <>
              <span className="text-[#CEDAD1]">/</span>
              <button 
                onClick={() => setSearchParams({})}
                className="text-xs font-bold text-[#1E4D2B] uppercase tracking-widest hover:underline"
              >
                {t(`categories.${id}`)}
              </button>
            </>
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {selectedTool ? (
            <motion.div
              key={selectedToolId}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-[#CEDAD1]"
            >
              <UniversalCalculator 
                toolId={selectedTool.id}
                titleEn={selectedTool.nameEn}
                titleAr={selectedTool.nameAr}
              />
            </motion.div>
          ) : Calculator ? (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-[#CEDAD1]"
            >
              <Calculator />
            </motion.div>
          ) : (
            <motion.div
              key="suite"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-display font-black text-[#1E4D2B] mb-4 uppercase italic">
                  {t(`categories.${id}`)} <span className="text-[#F6B919]">Suite</span>
                </h1>
                <p className="text-xl text-[#7A8B7E] font-medium max-w-2xl">
                  Explore our professional collection of specialized {t(`categories.${id}`)} tools.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suite?.tools.map((tool, idx) => (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setSearchParams({ tool: tool.id })}
                    className="group bg-white p-6 rounded-2xl border border-[#CEDAD1] hover:border-[#1E4D2B] hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-100 group-hover:text-[#F6B919] transition-opacity">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                    <div className="w-12 h-12 bg-[#F1F5F2] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1E4D2B] group-hover:text-white transition-colors">
                      <CalcIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-black text-[#1E4D2B] mb-2 leading-tight">
                      {currentLang === 'ar' ? tool.nameAr : tool.nameEn}
                    </h3>
                    <p className="text-xs font-bold text-[#7A8B7E] uppercase tracking-widest">
                      Institutional Precision
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
