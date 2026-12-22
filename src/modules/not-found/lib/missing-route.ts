import { localeFromSegment } from '@/shared/i18n/locale-routes';
import type { Locale } from '@/shared/i18n/types';

const MAX_DISPLAY_LENGTH = 64;

export type MissingRoute = {
  /** Path shown in the trace line, capped for display. */
  displayPath: string;
  /** Part of the path that resolves to a real route prefix. */
  matched: string;
  /** Unmatched tail, underlined in the trace line. */
  missed: string;
  /** Deepest real route branch for the hint. */
  branch: string;
};

/**
 * Splits a missing pathname into the real route prefix, failed tail and the
 * deepest branch that actually exists.
 */
export function resolveMissingRoute(pathname: string, locale: Locale): MissingRoute {
  const raw = pathname || '/';
  const displayPath = raw.length > MAX_DISPLAY_LENGTH ? `${raw.slice(0, MAX_DISPLAY_LENGTH - 1)}…` : raw;
  const segments = displayPath.split('/').filter(Boolean);
  const pathLocale = localeFromSegment(segments[0]);

  if (!pathLocale) {
    return { displayPath, matched: '', missed: displayPath, branch: `/${locale}` };
  }

  const prefix = `/${pathLocale}`;
  const rest = segments.slice(1);

  if (rest.length === 0) {
    return { displayPath, matched: '', missed: displayPath, branch: prefix };
  }

  if (rest[0] === 'blog' && rest.length > 1) {
    return {
      displayPath,
      matched: `${prefix}/blog/`,
      missed: rest.slice(1).join('/'),
      branch: `${prefix}/blog`,
    };
  }

  return {
    displayPath,
    matched: `${prefix}/`,
    missed: rest.join('/'),
    branch: prefix,
  };
}
