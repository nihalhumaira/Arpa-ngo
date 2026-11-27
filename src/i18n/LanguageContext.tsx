import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, SiteTranslations, translations } from './translations';

const STORAGE_KEY = 'arpa_lang';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: SiteTranslations;
  formatNumber: (value: number) => string;
  formatCounterIndex: (value: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'bn' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (nextLang: Language) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const formatNumber = (value: number): string => {
    return language === 'bn'
      ? value.toLocaleString('bn-BD')
      : value.toLocaleString('en-US');
  };

  const formatCounterIndex = (value: number): string => {
    const padded = String(value).padStart(2, '0');
    if (language !== 'bn') return padded;
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return padded.replace(/\d/g, (digit) => bnDigits[Number(digit)]);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        formatNumber,
        formatCounterIndex,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
