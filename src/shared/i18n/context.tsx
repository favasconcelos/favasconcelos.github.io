import { createContext, type JSX, type ReactNode } from 'react';

import { getMessages } from '@/shared/i18n/messages';
import type { Locale, Translation } from '@/shared/i18n/types';

export type I18nContextValue = {
  locale: Locale;
  messages: Translation;
};

/** Context object read by `useI18n`; exported so the hook can live in `shared/hooks`. */
export const I18nContext = createContext<I18nContextValue | null>(null);

/** Provides the route-selected locale and its messages synchronously. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }): JSX.Element {
  const messages = getMessages(locale);
  const value: I18nContextValue = { locale, messages };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
