import { createContext, useEffect, useMemo, type JSX, type ReactNode } from 'react';

import { getMessages } from '@/shared/i18n/messages';
import { HTML_LANG, type Locale, type Translation } from '@/shared/i18n/types';

export type I18nContextValue = {
  locale: Locale;
  messages: Translation;
};

/** Context object read by `useI18n`; exported so the hook can live in `shared/hooks`. */
export const I18nContext = createContext<I18nContextValue | null>(null);

/** Provides the active locale and its synchronously resolved message tree. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }): JSX.Element {
  const value = useMemo<I18nContextValue>(() => ({ locale, messages: getMessages(locale) }), [locale]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
