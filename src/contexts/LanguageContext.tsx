import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { LocalizedString } from '../types';

export type Language = 'en' | 'zh';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  /** Translate a {en, zh} string object */
  t: (localized: LocalizedString) => string;
  /** Translate a pair of strings: L(english, chinese) */
  L: (en: string, zh: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return saved === 'zh' ? 'zh' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'zh' : 'en'));
  };

  const t = (localized: LocalizedString) => localized[language] || localized.en;
  const L = (en: string, zh: string) => (language === 'zh' ? zh : en);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, L }}>
      {children}
    </LanguageContext.Provider>
  );
};
