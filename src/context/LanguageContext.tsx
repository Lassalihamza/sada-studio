import React, { createContext, useContext, useState, useEffect } from 'react';
import { AR_TRANSLATION, EN_TRANSLATION } from '../types';

type Language = 'ar' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLanguage: () => void;
  t: typeof AR_TRANSLATION;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('sada_lang');
    return (saved as Language) || 'ar';
  });

  useEffect(() => {
    localStorage.setItem('sada_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const toggleLanguage = () => {
    setLangState((p) => (p === 'ar' ? 'en' : 'ar'));
  };

  const t = lang === 'ar' ? AR_TRANSLATION : EN_TRANSLATION;
  const isRtl = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t, isRtl }}>
      <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen text-[#F2EDE6] font-cairo">
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
