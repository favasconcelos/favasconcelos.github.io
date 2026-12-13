import { useI18n } from '@/shared/hooks/use-i18n';
import { type I18nContextValue } from '@/shared/i18n/context';

/** Returns the active locale plus its setter and translated messages. */
export function useLocale(): I18nContextValue {
  return useI18n();
}
