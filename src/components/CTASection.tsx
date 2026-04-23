'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-700';
  const cardBg = theme === 'dark' ? 'from-zinc-800 to-zinc-900 border-zinc-700' : 'from-gray-100 to-gray-200 border-gray-300';

  return (
    <section id="cta" className={`py-24 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className={`p-12 md:p-16 rounded-3xl bg-gradient-to-br ${cardBg}`}>
          <h2 className={`text-3xl md:text-4xl font-bold ${textClass} mb-4`}>{t('cta.title')}</h2>
          <p className={`${mutedClass} mb-8`}>{t('cta.subtitle')}</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://wa.me/yournumber"
              className={`inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full transition-all ${theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
            >
              {t('cta.button')}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="mailto:info@mantapsystem.com"
              className={`inline-flex px-8 py-4 text-base font-medium ${mutedClass} hover:text-black dark:hover:text-white transition-colors`}
            >
              {t('cta.contact')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}