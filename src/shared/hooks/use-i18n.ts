import { useContext } from 'react';

import { I18nContext, type I18nContextValue } from '@/shared/i18n/context';

/** Reads the i18n context and throws when used outside `I18nProvider`. */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (context === null) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
