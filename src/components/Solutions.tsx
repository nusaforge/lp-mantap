'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { ArrowRight } from 'lucide-react';

const solutions = [
  { key: '1', icon: '🏗️' },
  { key: '2', icon: '💼' },
  { key: '3', icon: '🏭' },
  { key: '4', icon: '🛒' },
];

export default function Solutions() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-700';
  const cardClass = theme === 'dark' ? 'bg-gray-900 border-zinc-800 hover:border-zinc-700' : 'bg-gray-50 border-gray-300 hover:border-gray-400';

  return (
    <section id="solutions" className={`py-24 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold ${textClass} mb-4`}>{t('solutions.title')}</h2>
          <p className={mutedClass}>{t('solutions.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((sol) => (
            <div key={sol.key} className={`group p-8 rounded-2xl border cursor-pointer transition-all ${cardClass}`}>
              <div className="text-4xl mb-4">{sol.icon}</div>
              <h3 className={`text-xl font-semibold ${textClass} mb-2`}>{t(`solutions.${sol.key}.title`)}</h3>
              <p className={`${mutedClass} mb-4`}>{t(`solutions.${sol.key}.desc`)}</p>
              <span className={`inline-flex items-center gap-1 text-sm ${mutedClass} group-hover:text-black dark:group-hover:text-white transition-colors`}>
                Learn more <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}