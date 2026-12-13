import { createContext, useCallback, useEffect, useState, type JSX, type ReactNode } from 'react';

import { Loader } from '@/shared/components/loader';
import { preloadLocale } from '@/shared/i18n/messages';
import { detectLocale, HTML_LANG, isLocale, type Locale, type Translation } from '@/shared/i18n/types';

const STORAGE_KEY = 'preferred-language';

export type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Translation;
};

/** Context object read by `useI18n`; exported so the hook can live in `shared/hooks`. */
export const I18nContext = createContext<I18nContextValue | null>(null);

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored)) return stored;

  return detectLocale();
}

/** Provides the active locale, its setter, and the translated message tree. */
export function I18nProvider({ children }: { children: ReactNode }): JSX.Element | null {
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
  if (!messages) return <Loader className="min-h-screen" />;

  const value: I18nContextValue = { locale, setLocale, messages };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
