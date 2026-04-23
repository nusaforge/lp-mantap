'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'id';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  mounted: boolean;
}

const translations = {
  en: {
    // Navigation
    'nav.solutions': 'Solutions',
    'nav.features': 'Features', 
    'nav.testimonials': 'Testimonials',
    'nav.faq': 'FAQ',
    'nav.get_demo': 'Get a Demo',
    'nav.pricing': 'Pricing',
    
    // Hero
    'hero.badge': 'Custom ERP Solutions for Modern Businesses',
    'hero.title': 'Transform Your Business Operations',
    'hero.subtitle': 'Streamline processes, reduce costs, and scale efficiently with our custom-built ERP solutions designed for construction and professional businesses.',
    'hero.cta': 'Get Started',
    'hero.learn_more': 'Learn More',
    'hero.trust1': '30-day free trial',
    'hero.trust2': 'No credit card required',
    
    // Stats
    'stats.projects': 'Projects Managed',
    'stats.clients': 'Happy Clients',
    'stats.uptime': 'Uptime Guarantee',
    'stats.support': '24/7 Support',
    
    // Features
    'features.title': 'Powerful Features',
    'features.subtitle': 'Everything you need to streamline your operations',
    
    'features.1.title': 'Hybrid Architecture',
    'features.1.desc': 'Work offline or online. Our hybrid system ensures your operations never stop, even without internet.',
    
    'features.2.title': 'Custom Reports',
    'features.2.desc': 'Generate actionable insights with flexible, customizable reports tailored to your KPIs.',
    
    'features.3.title': 'High Performance',
    'features.3.desc': 'Lightning-fast response times with optimized database architecture.',
    
    'features.4.title': 'Enterprise Security',
    'features.4.desc': 'Bank-grade encryption, role-based access control, and compliance-ready infrastructure.',
    
    'features.5.title': 'Dedicated Support',
    'features.5.desc': '24/7 technical assistance with dedicated account managers.',
    
    'features.6.title': 'Mobile Ready',
    'features.6.desc': 'Access from any device with responsive design and mobile app support.',
    
    // Solutions
    'solutions.title': 'Industry Solutions',
    'solutions.subtitle': 'Specialized ERP for your sector',
    'solutions.1.title': 'Construction',
    'solutions.1.desc': 'End-to-end project tracking, resource allocation, and real-time collaboration.',
    'solutions.2.title': 'Professional Services',
    'solutions.2.desc': 'Client management, automated billing, and project tracking.',
    'solutions.3.title': 'Manufacturing',
    'solutions.3.desc': 'Inventory management, production scheduling, and quality control.',
    'solutions.4.title': 'Retail & Distribution',
    'solutions.4.desc': 'Multi-channel inventory and supply chain optimization.',
    
    // Testimonials
    'testimonials.title': 'What Our Clients Say',
    'testimonials.subtitle': 'Trusted by industry leaders',
    'testimonials.1.name': 'Ahmad Suryadi',
    'testimonials.1.role': 'Project Manager, PT Bina Karya',
    'testimonials.1.quote': 'MANTAP System transformed how we manage construction projects. The hybrid feature is a game-changer.',
    'testimonials.2.name': 'Dewi Kusuma',
    'testimonials.2.role': 'Finance Director, Wisma Nusantara',
    'testimonials.2.quote': 'Customizable reports give us exact insights we need. Implementation was smooth, support is exceptional.',
    'testimonials.3.name': 'Budi Santoso',
    'testimonials.3.role': 'Operations Manager, Citra Mandiri',
    'testimonials.3.quote': 'Best ERP solution with flexible customization and competitive pricing. Highly recommended!',
    
    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Everything you need to know',
    'faq.q1': 'How long does implementation take?',
    'faq.a1': 'Typical implementation takes 2-4 weeks including customization, data migration, and user training.',
    'faq.q2': 'Can it be customized?',
    'faq.a2': 'Absolutely! We tailor modules, reports, and features to your exact business requirements.',
    'faq.q3': 'What about support?',
    'faq.a3': 'We provide 24/7 technical assistance and dedicated account managers for enterprise clients.',
    'faq.q4': 'How does offline mode work?',
    'faq.a4': 'Our hybrid architecture allows full functionality offline, with automatic sync when reconnected.',
    
    // CTA
    'cta.title': 'Ready to Transform Your Business?',
    'cta.subtitle': 'Join hundreds of companies streamlining with MANTAP',
    'cta.button': 'Get a Demo',
    'cta.contact': 'Contact Sales',
    
    // Footer
    'footer.tagline': 'Custom ERP solutions for construction and professional businesses.',
    'footer.product': 'Product',
    'footer.company': 'Company',
    'footer.support': 'Support',
    'footer.copyright': '© 2024 MANTAP System. All rights reserved.',
  },
  id: {
    // Navigation
    'nav.solutions': 'Solusi',
    'nav.features': 'Fitur',
    'nav.testimonials': 'Testimoni',
    'nav.faq': 'FAQ',
    'nav.get_demo': 'Dapatkan Demo',
    'nav.pricing': 'Harga',
    
    // Hero
    'hero.badge': 'Solusi ERP Custom untuk Bisnis Modern',
    'hero.title': 'Transformasi Operasi Bisnis Anda',
    'hero.subtitle': 'Sederhanakan proses, kurangi biaya, dan skala efisien dengan solusi ERP custom kami.',
    'hero.cta': 'Mulai Sekarang',
    'hero.learn_more': 'Pelajari Lebih Lanjut',
    'hero.trust1': 'Trial gratis 30 hari',
    'hero.trust2': 'Tanpa kartu kredit',
    
    // Stats
    'stats.projects': 'Proyek Dikelola',
    'stats.clients': 'Klien Puas',
    'stats.uptime': 'Jaminan Uptime',
    'stats.support': 'Dukungan 24/7',
    
    // Features
    'features.title': 'Fitur Powerful',
    'features.subtitle': 'Semua yang Anda butuhkan',
    
    'features.1.title': 'Arsitektur Hybrid',
    'features.1.desc': 'Bekerja offline atau online. Sistem hybrid kami memastikan operasi tidak pernah berhenti.',
    
    'features.2.title': 'Laporan Custom',
    'features.2.desc': 'Hasilkan insight dengan laporan yang disesuaikan dengan KPI Anda.',
    
    'features.3.title': 'Performa Tinggi',
    'features.3.desc': 'Waktu respons super cepat dengan arsitektur database teroptimasi.',
    
    'features.4.title': 'Keamanan Enterprise',
    'features.4.desc': 'Enkripsi tingkat bank dan kontrol akses berbasis peran.',
    
    'features.5.title': 'Dukungan Dedicated',
    'features.5.desc': 'Bantuan teknis 24/7 dengan account manager khusus.',
    
    'features.6.title': 'Siap Mobile',
    'features.6.desc': 'Akses dari perangkat apa pun dengan desain responsif.',
    
    // Solutions
    'solutions.title': 'Solusi Industri',
    'solutions.subtitle': 'ERP khusus untuk sektor Anda',
    'solutions.1.title': 'Konstruksi',
    'solutions.1.desc': 'Pelacakan proyek, alokasi sumber daya, dan kolaborasi real-time.',
    'solutions.2.title': 'Layanan Profesional',
    'solutions.2.desc': 'Manajemen klien, penagihan otomatis, dan pelacakan proyek.',
    'solutions.3.title': 'Manufaktur',
    'solutions.3.desc': 'Manajemen inventori dan penjadwalan produksi.',
    'solutions.4.title': 'Retail & Distribusi',
    'solutions.4.desc': 'Inventori multi-channel dan optimasi supply chain.',
    
    // Testimonials
    'testimonials.title': 'Kata Klien Kami',
    'testimonials.subtitle': 'Dipercaya pemimpin industri',
    'testimonials.1.name': 'Ahmad Suryadi',
    'testimonials.1.role': 'Project Manager, PT Bina Karya',
    'testimonials.1.quote': 'MANTAP mengubah cara kami mengelola proyek. Fitur hybrid sangat membantu.',
    'testimonials.2.name': 'Dewi Kusuma',
    'testimonials.2.role': 'Finance Director, Wisma Nusantara',
    'testimonials.2.quote': 'Laporan yang dapat disesuaikan memberikan insight yang tepat. Implementasi lancar.',
    'testimonials.3.name': 'Budi Santoso',
    'testimonials.3.role': 'Operations Manager, Citra Mandiri',
    'testimonials.3.quote': 'Solusi ERP terbaik dengan kustomisasi fleksibel dan harga kompetitif!',
    
    // FAQ
    'faq.title': 'Pertanyaan Umum',
    'faq.subtitle': 'Yang perlu Anda ketahui',
    'faq.q1': 'Berapa lama implementasi?',
    'faq.a1': 'Implementasi biasanya memakan waktu 2-4 minggu.',
    'faq.q2': 'Bisa dikustomisasi?',
    'faq.a2': 'Tentu! Kami menyesuaikan dengan kebutuhan bisnis Anda.',
    'faq.q3': 'Bagaimana dengan dukungan?',
    'faq.a3': 'Kami menyediakan bantuan teknis 24/7.',
    'faq.q4': 'Bagaimana mode offline bekerja?',
    'faq.a4': 'Arsitektur hybrid memungkinkan fungsionalitas penuh offline.',
    
    // CTA
    'cta.title': 'Siap Mengubah Bisnis?',
    'cta.subtitle': 'Bergabung dengan perusahaan yang sudah streamline',
    'cta.button': 'Dapatkan Demo',
    'cta.contact': 'Hubungi Sales',
    
    // Footer
    'footer.tagline': 'Solusi ERP custom untuk bisnis konstruksi dan profesional.',
    'footer.product': 'Produk',
    'footer.company': 'Perusahaan',
    'footer.support': 'Dukungan',
    'footer.copyright': '© 2024 MANTAP System. All rights reserved.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('language') as Language;
    if (stored === 'en' || stored === 'id') {
      setLanguage(stored);
    }
    setMounted(true);
  }, []);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}