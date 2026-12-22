import { useLocation } from 'react-router';

import { localeFromPathname } from '@/shared/i18n/locale-routes';
import type { Locale } from '@/shared/i18n/types';

/** Reads the active locale from the current URL path, falling back to English. */
export function useRouteLocale(): Locale {
  const { pathname } = useLocation();
  return localeFromPathname(pathname) ?? 'en';
}
