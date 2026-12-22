import { br } from '@/shared/i18n/locales/br';
import { en } from '@/shared/i18n/locales/en';
import { es } from '@/shared/i18n/locales/es';
import type { Locale, Translation } from '@/shared/i18n/types';

const MESSAGES: Record<Locale, Translation> = { en, br, es };

/** Returns the translated message tree synchronously for the active locale. */
export function getMessages(locale: Locale): Translation {
  return MESSAGES[locale];
}
