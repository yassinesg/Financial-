import { Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#11321D] py-20 px-6 lg:px-12 text-white border-t-8 border-[#F6B919]">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex flex-col items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-[#F6B919] mb-4">
            <Shield className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-display font-black tracking-tighter uppercase italic">
            {t('app.name')}<span className="text-[#F6B919]">{t('app.pro')}</span>
          </h2>
          <p className="text-[#7A8B7E] text-sm font-medium tracking-widest uppercase">
            {t('app.tagline')}
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16 text-sm text-balance text-[#B5C1B8] leading-relaxed">
          <p className="mb-4">
            KJE Computer Solutions, Inc.<br />
            1730 New Brighton Blvd. PMB #111<br />
            Minneapolis, MN 55413<br />
            (612) 331-2291
          </p>
          <p className="text-xs italic text-[#7A8B7E]">
            Information and interactive calculators are made available to you as self-help tools for your independent use and are not intended to provide investment advice. We cannot and do not guarantee their applicability or accuracy in regards to your individual circumstances. All examples are hypothetical and are for illustrative purposes. We encourage you to seek personalized advice from qualified professionals regarding all personal finance issues.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A8B7E] pt-10 border-t border-white/5">
           <a href="#" className="hover:text-[#F6B919] transition-colors">Privacy Policy</a>
           <a href="#" className="hover:text-[#F6B919] transition-colors">Terms of Service</a>
           <a href="#" className="hover:text-[#F6B919] transition-colors">Security Core</a>
           <a href="#" className="hover:text-[#F6B919] transition-colors">Sitemap</a>
        </div>

        <p className="mt-12 text-[10px] font-bold text-[#7A8B7E] uppercase tracking-widest">
          © 2024 {t('app.name')} {t('app.pro')} — {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}

