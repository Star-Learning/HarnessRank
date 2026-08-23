'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'zh' | 'en';

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: 'zh', setLanguage: () => undefined });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>('zh');

  useEffect(() => {
    const stored = window.localStorage.getItem('harnessrank-language');
    if (stored !== 'en' && stored !== 'zh') return;
    const timer = window.setTimeout(() => updateLanguage(stored), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.dataset.language = language;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage(next: Language) {
      window.localStorage.setItem('harnessrank-language', next);
      updateLanguage(next);
    },
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function I18nText({ zh, en }: { zh: ReactNode; en: ReactNode }) {
  const { language } = useLanguage();
  return <>{language === 'zh' ? zh : en}</>;
}

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-switch" aria-label={language === 'zh' ? '语言选择' : 'Language'}>
      <button className={language === 'zh' ? 'active' : ''} onClick={() => setLanguage('zh')} type="button" aria-pressed={language === 'zh'}>中</button>
      <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')} type="button" aria-pressed={language === 'en'}>EN</button>
    </div>
  );
}
