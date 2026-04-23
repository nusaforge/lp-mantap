'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { Star } from 'lucide-react';

const testimonials = ['1', '2', '3'];

export default function Testimonials() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-700';

  return (
    <section id="testimonials" className={`py-24 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold ${textClass} mb-4`}>{t('testimonials.title')}</h2>
          <p className={mutedClass}>{t('testimonials.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((key) => (
            <div key={key} className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-black border-zinc-800' : 'bg-white border-gray-300'}`}>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className={`${mutedClass} mb-6 leading-relaxed`}>"{t(`testimonials.${key}.quote`)}"</p>
              <div>
                <p className={`${textClass} font-medium`}>{t(`testimonials.${key}.name`)}</p>
                <p className={`${mutedClass} text-sm`}>{t(`testimonials.${key}.role`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}