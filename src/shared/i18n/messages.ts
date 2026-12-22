import { br } from '@/shared/i18n/locales/br';
import { en } from '@/shared/i18n/locales/en';
import { es } from '@/shared/i18n/locales/es';
import type { Locale, Translation } from '@/shared/i18n/types';

const messagesByLocale: Record<Locale, Translation> = { en, br, es };

/** Returns the message tree synchronously so the first render matches the prerendered HTML. */
export function getMessages(locale: Locale): Translation {
  return messagesByLocale[locale];
}
