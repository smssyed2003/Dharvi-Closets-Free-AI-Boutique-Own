"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'ta';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.collections': 'Collections',
    'hero.title': 'Elegant Fashion for Every Occasion',
    'hero.subtitle': 'Discover our exquisite collection',
    'hero.shop_now': 'Shop Now',
  },
  ta: {
    'nav.home': 'முகப்பு',
    'nav.shop': 'கடை',
    'nav.collections': 'தொகுப்புகள்',
    'hero.title': 'ஒவ்வொரு நிகழ்வுக்கும் அழகான ஆடைகள்',
    'hero.subtitle': 'எங்கள் விசித்திரமான தொகுப்பைக் கண்டறியுங்கள்',
    'hero.shop_now': 'இப்போது வாங்க',
  },
};

const LanguageContext = createContext<LanguageContextType>({} as LanguageContextType);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ta')) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
