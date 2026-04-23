'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-700';
  const bgSection = theme === 'dark' ? 'bg-black' : 'bg-white';
  const bgGradient = theme === 'dark' ? 'from-black via-gray-900 to-black' : 'from-white via-gray-50 to-gray-100';

  return (
    <section className={`relative min-h-screen flex items-center pt-16 overflow-hidden ${bgSection}`}>
      <div className={`absolute inset-0 bg-gradient-to-b ${bgGradient}`}></div>
      
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${theme === 'dark' ? 'bg-zinc-900/50' : 'bg-gray-100'} border ${theme === 'dark' ? 'border-zinc-800' : 'border-gray-200'} mb-8`}>
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span className={`text-sm ${mutedClass}`}>{t('hero.badge')}</span>
        </div>

        <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold ${textClass} mb-8 leading-[1.1]`}>
          {t('hero.title')}
        </h1>

        <p className={`text-lg md:text-xl ${mutedClass} max-w-2xl mx-auto mb-10 leading-relaxed`}>
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a href="#cta" className={`inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full transition-all ${theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}>
            {t('hero.cta')}
            <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#features" className={`inline-flex items-center px-8 py-4 text-base font-medium ${mutedClass} hover:text-black dark:hover:text-white transition-colors`}>
            {t('hero.learn_more')}
          </a>
        </div>

        <div className={`flex items-center justify-center gap-8 text-sm ${theme === 'dark' ? 'text-zinc-500' : 'text-gray-600'}`}>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 text-blue-500">✓</span>
            <span>{t('hero.trust1')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 text-blue-500">✓</span>
            <span>{t('hero.trust2')}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className={`w-5 h-8 border ${theme === 'dark' ? 'border-zinc-700' : 'border-gray-400'} rounded-full flex justify-center pt-1`}>
          <div className={`w-1 h-2 ${theme === 'dark' ? 'bg-zinc-500' : 'bg-gray-500'} rounded-full animate-bounce`} />
        </div>
      </div>
    </section>
  );
}