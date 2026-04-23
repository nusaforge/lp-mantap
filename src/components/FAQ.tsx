'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = ['1', '2', '3', '4'];

export default function FAQ() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-700';

  return (
    <section id="faq" className={`py-24 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold ${textClass} mb-4`}>{t('faq.title')}</h2>
          <p className={mutedClass}>{t('faq.subtitle')}</p>
        </div>

        <div className="space-y-3">
          {faqs.map((key) => (
            <div key={key} className={`rounded-xl border overflow-hidden ${theme === 'dark' ? 'bg-gray-900 border-zinc-800' : 'bg-gray-100 border-gray-300'}`}>
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === parseInt(key) - 1 ? null : parseInt(key) - 1)}
              >
                <span className={`font-medium ${textClass}`}>{t(`faq.q${key}`)}</span>
                {openIndex === parseInt(key) - 1 ? (
                  <Minus className={`w-5 h-5 ${mutedClass}`} />
                ) : (
                  <Plus className={`w-5 h-5 ${mutedClass}`} />
                )}
              </button>
              {openIndex === parseInt(key) - 1 && (
                <div className="px-6 pb-4">
                  <p className={mutedClass}>{t(`faq.a${key}`)}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}