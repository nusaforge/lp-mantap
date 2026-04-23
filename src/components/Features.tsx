'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { CloudOff, FileText, Zap, Shield, Headphones, Smartphone } from 'lucide-react';

const featureIcons = [CloudOff, FileText, Zap, Shield, Headphones, Smartphone];

export default function Features() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const features = [
    { key: '1', title: t('features.1.title'), desc: t('features.1.desc') },
    { key: '2', title: t('features.2.title'), desc: t('features.2.desc') },
    { key: '3', title: t('features.3.title'), desc: t('features.3.desc') },
    { key: '4', title: t('features.4.title'), desc: t('features.4.desc') },
    { key: '5', title: t('features.5.title'), desc: t('features.5.desc') },
    { key: '6', title: t('features.6.title'), desc: t('features.6.desc') },
  ];

  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-700';
  const cardBg = theme === 'dark' ? 'bg-black border-zinc-800 hover:border-zinc-700' : 'bg-white border-gray-300 hover:border-gray-400';

  return (
    <section id="features" className={`py-24 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold ${textClass} mb-4`}>{t('features.title')}</h2>
          <p className={mutedClass}>{t('features.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <div key={feature.key} className={`group p-6 rounded-2xl border transition-all ${cardBg}`}>
                <Icon className={`w-6 h-6 ${mutedClass} mb-4`} />
                <h3 className={`text-lg font-semibold ${textClass} mb-2`}>{feature.title}</h3>
                <p className={`${mutedClass} text-sm leading-relaxed`}>{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}