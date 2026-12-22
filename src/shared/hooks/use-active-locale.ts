import { useRouterState } from '@tanstack/react-router';

import { localeFromPublicSegment } from '@/shared/i18n/locale-routes';
import type { Locale } from '@/shared/i18n/types';

/**
 * Reads the locale from the matched `$locale` route. Invalid or not-found
 * routes fall back to English so the single static 404 page hydrates cleanly.
 */
export function useActiveLocale(): Locale {
  return useRouterState({
    select: (state) => {
      if (state.matches.some((match) => match.status === 'notFound' || match._notFound)) return 'en';
      const localeMatch = state.matches.find((match) => match.routeId === '/$locale');
      const params = localeMatch?.params as Record<string, unknown> | undefined;
      const segment = typeof params?.locale === 'string' ? params.locale : undefined;
      return localeFromPublicSegment(segment) ?? 'en';
    },
  });
}
