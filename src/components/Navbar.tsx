'use client';

import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#solutions', label: t('nav.solutions') },
    { href: '#features', label: t('nav.features') },
    { href: '#testimonials', label: t('nav.testimonials') },
    { href: '#faq', label: t('nav.faq') },
  ];

  const bgClass = scrolled 
    ? theme === 'dark' ? 'bg-black/90 backdrop-blur-lg border-b border-zinc-800' 
    : 'bg-white/90 backdrop-blur-lg border-b border-gray-200' 
    : 'bg-transparent';

  const textClass = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const mutedClass = theme === 'dark' ? 'text-zinc-400' : 'text-gray-600';
  const hoverTextClass = theme === 'dark' ? 'hover:text-white' : 'hover:text-gray-900';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}>
              <span className={`font-bold text-sm ${theme === 'dark' ? 'text-black' : 'text-white'}`}>M</span>
            </div>
            <span className={`text-xl font-bold ${textClass}`}>MANTAP</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`text-sm ${mutedClass} ${hoverTextClass} transition-colors`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-gray-100'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className={`w-5 h-5 ${mutedClass}`} />
              ) : (
                <Moon className={`w-5 h-5 ${mutedClass}`} />
              )}
            </button>
            
            <button
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${theme === 'dark' ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-black'}`}
            >
              {language.toUpperCase()}
            </button>

            <Link href="#cta" className={`hidden sm:flex px-4 py-2 text-sm font-medium rounded-lg transition-colors ${theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}>
              {t('nav.get_demo')}
            </Link>

            <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className={`w-6 h-6 ${textClass}`} /> : <Menu className={`w-6 h-6 ${textClass}`} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className={`md:hidden py-4 border-t ${theme === 'dark' ? 'border-zinc-800' : 'border-gray-200'}`}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`block py-2 ${mutedClass}`} onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}