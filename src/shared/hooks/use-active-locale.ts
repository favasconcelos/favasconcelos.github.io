import { useRouterState } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import { localeFromPathname, localeFromSegment } from '@/shared/i18n/locale-routes';
import type { Locale } from '@/shared/i18n/types';

/**
 * Reads the locale from the matched `$locale` route. Invalid or not-found
 * routes start in English so the single static 404 page hydrates cleanly, then
 * upgrade to a supported locale in the pathname after mount.
 */
export function useActiveLocale(): Locale {
  const [hydrated, setHydrated] = useState(false);
  const routeLocale = useRouterState({
    select: (state) => {
      if (state.matches.some((match) => match.status === 'notFound' || match._notFound)) return 'en';
      const localeMatch = state.matches.find((match) => match.routeId === '/$locale');
      const params = localeMatch?.params as Record<string, unknown> | undefined;
      const segment = typeof params?.locale === 'string' ? params.locale : undefined;
      return localeFromSegment(segment) ?? 'en';
    },
  });
  const pathnameLocale = useRouterState({ select: (state) => localeFromPathname(state.location.pathname) });

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (hydrated) return pathnameLocale ?? routeLocale;
  return routeLocale;
}
