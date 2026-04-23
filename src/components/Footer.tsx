'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

export default function Footer() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const textClass = theme === 'dark' ? 'text-white' : 'text-black';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-600';

  const footerLinks = {
    product: ['Features', 'Solutions', 'Pricing', 'Integrations'],
    company: ['About', 'Testimonials', 'Careers', 'Contact'],
    support: ['FAQ', 'Documentation', 'Help Center', 'Status'],
  };

  return (
    <footer className={`py-12 ${theme === 'dark' ? 'bg-black' : 'bg-white'} border-t ${theme === 'dark' ? 'border-zinc-800' : 'border-gray-300'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}>
                <span className={`font-bold text-sm ${theme === 'dark' ? 'text-black' : 'text-white'}`}>M</span>
              </div>
              <span className={`text-xl font-bold ${textClass}`}>MANTAP</span>
            </Link>
            <p className={`${mutedClass} text-sm`}>{t('footer.tagline')}</p>
          </div>

          <div>
            <h4 className={`font-medium mb-4 ${textClass}`}>{t('footer.product')}</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link}><Link href="#" className={`${mutedClass} hover:text-black dark:hover:text-white text-sm`}>{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`font-medium mb-4 ${textClass}`}>{t('footer.company')}</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link}><Link href="#" className={`${mutedClass} hover:text-black dark:hover:text-white text-sm`}>{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={`font-medium mb-4 ${textClass}`}>{t('footer.support')}</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link}><Link href="#" className={`${mutedClass} hover:text-black dark:hover:text-white text-sm`}>{link}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`pt-8 border-t ${theme === 'dark' ? 'border-zinc-800' : 'border-gray-300'} flex flex-col md:flex-row justify-between items-center gap-4`}>
          <p className={`${mutedClass} text-sm`}>{t('footer.copyright')}</p>
          <div className="flex gap-6">
            <Link href="#" className={`${mutedClass} hover:text-black dark:hover:text-white text-sm`}>Privacy Policy</Link>
            <Link href="#" className={`${mutedClass} hover:text-black dark:hover:text-white text-sm`}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}