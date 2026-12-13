import { createContext, useCallback, useContext, useEffect, useState } from 'react';

import { preloadLocale } from '@/shared/i18n/messages';
import { detectLocale, HTML_LANG, isLocale, type Locale, type Translation } from '@/shared/i18n/types';

const STORAGE_KEY = 'preferred-language';

export type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Translation;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored)) return stored;

  return detectLocale();
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale);
  const [messages, setMessages] = useState<Translation | null>(null);

  // Load locale messages — initial mount and every locale change
  useEffect(() => {
    let cancelled = false;
    preloadLocale(locale).then((msgs) => {
      if (!cancelled) setMessages(msgs);
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setLocaleState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  // Wait until messages are loaded before rendering children
  if (!messages) return null;

  const value: I18nContextValue = { locale, setLocale, messages };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (context === null) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
