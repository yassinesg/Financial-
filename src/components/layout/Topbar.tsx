import { useState, useEffect } from 'react';
import { Sun, Moon, Globe, Shield, Languages, Menu, X, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSettingsStore, CURRENCIES, LANGUAGES } from '@/store/useSettingsStore';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Topbar() {
  const { currency, setCurrency, language, setLanguage } = useSettingsStore();
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, i18n]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'light';
    
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full">
      {/* Main Nav Bar */}
      <div className={cn(
        'w-full transition-all duration-500',
        scrolled 
          ? 'h-16 bg-[#1E4D2B] shadow-lg' 
          : 'h-20 bg-[#1E4D2B]'
      )}>
        <div className="max-w-7xl mx-auto h-full w-full flex items-center justify-between px-6 lg:px-12">
          <Link to="/" className="flex items-center gap-4 group cursor-pointer">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-[#F6B919] font-black group-hover:bg-[#F6B919] group-hover:text-[#1E4D2B] transition-all duration-300">
              <Shield className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-white font-display leading-none uppercase italic">
                {t('app.name')}<span className="text-[#F6B919]">{t('app.pro')}</span>
              </h1>
              <span className="text-[9px] font-bold text-white/70 uppercase tracking-widest mt-1">{t('app.tagline')}</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {/* Desktop Controls */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language Selector */}
              <div className="flex items-center gap-2 bg-white/10 pl-3 pr-1 py-1 rounded-md border border-white/20 focus-within:border-brand-accent transition-all">
                <Languages className="w-3.5 h-3.5 text-white/70" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-transparent text-[11px] font-black uppercase tracking-wider cursor-pointer focus:outline-none pr-4 text-white appearance-none"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="text-black">
                      {l.flag} {l.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Currency Selector */}
              <div className="flex items-center gap-2 bg-white/10 pl-3 pr-1 py-1 rounded-md border border-white/20 focus-within:border-brand-accent transition-all">
                <Globe className="w-3.5 h-3.5 text-white/70" />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-transparent text-[11px] font-black uppercase tracking-wider cursor-pointer focus:outline-none pr-4 text-white appearance-none"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code} className="text-black">
                      {c.code} ({c.symbol})
                    </option>
                  ))}
                </select>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-white/10 text-white hover:text-[#F6B919] transition-all active:scale-95 border border-white/20"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-white/10 text-white hover:text-[#F6B919] transition-all active:scale-95 border border-white/20"
              aria-label="Toggle Mobile Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Side Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[51]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-[#1E4D2B] z-[52] p-8 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <Shield className="w-8 h-8 text-[#F6B919]" />
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-lg bg-white/10 text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Language in Mobile Menu */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block px-1">
                    Language
                  </label>
                  <div className="flex flex-col gap-2">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLanguage(l.code);
                          setIsMenuOpen(false);
                        }}
                        className={cn(
                          "w-full p-4 rounded-xl flex items-center justify-between transition-all",
                          language === l.code 
                            ? "bg-[#F6B919] text-[#1E4D2B]" 
                            : "bg-white/5 text-white hover:bg-white/10"
                        )}
                      >
                        <span className="font-bold">{l.name}</span>
                        <span className="text-xl">{l.flag}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Currency in Mobile Menu */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block px-1">
                    Currency
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setCurrency(c.code);
                          setIsMenuOpen(false);
                        }}
                        className={cn(
                          "p-3 rounded-xl flex items-center justify-center gap-2 transition-all text-xs font-bold",
                          currency === c.code 
                            ? "bg-[#F6B919] text-[#1E4D2B]" 
                            : "bg-white/5 text-white hover:bg-white/10"
                        )}
                      >
                        <span>{c.code}</span>
                        <span>({c.symbol})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme in Mobile Menu */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block px-1">
                    Appearance
                  </label>
                  <button
                    onClick={() => {
                      toggleTheme();
                      setIsMenuOpen(false);
                    }}
                    className="w-full p-4 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-between text-white transition-all"
                  >
                    <span className="font-bold uppercase tracking-widest text-xs">
                      {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                    </span>
                    {theme === 'light' ? <Moon className="w-5 h-5 text-[#F6B919]" /> : <Sun className="w-5 h-5 text-[#F6B919]" />}
                  </button>
                </div>
              </div>

              <div className="mt-auto text-center">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                  Calculator Suite Pro v2.0
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

