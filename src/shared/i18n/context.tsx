import { createContext, type JSX, type ReactNode } from 'react';

import { getMessages } from '@/shared/i18n/messages';
import type { Locale, Translation } from '@/shared/i18n/types';

export type I18nContextValue = {
  locale: Locale;
  messages: Translation;
};

/** Context object read by `useI18n`; exported so the hook can live in `shared/hooks`. */
export const I18nContext = createContext<I18nContextValue | null>(null);

/** Provides a fixed locale and its synchronously available messages to client islands. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }): JSX.Element {
  const value: I18nContextValue = { locale, messages: getMessages(locale) };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
