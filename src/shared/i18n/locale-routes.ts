import type { Locale } from './types.ts';

export const PUBLIC_LOCALE_SEGMENTS = ['en', 'pt', 'es'] as const;

export type PublicLocaleSegment = (typeof PUBLIC_LOCALE_SEGMENTS)[number];

/** Maps internal locale ids to their public URL segment. `br` is served at `/pt`. */
export const LOCALE_SEGMENT: Record<Locale, PublicLocaleSegment> = { en: 'en', br: 'pt', es: 'es' };

/** Returns the public path segment for a locale. */
export function localeSegment(locale: Locale): PublicLocaleSegment {
  return LOCALE_SEGMENT[locale];
}

/** Maps a public path segment to an internal locale id, or null when unsupported. */
export function localeFromSegment(segment: string | null | undefined): Locale | null {
  switch (segment) {
    case 'en':
      return 'en';
    case 'pt':
      return 'br';
    case 'es':
      return 'es';
    default:
      return null;
  }
}

/** Builds an absolute path for a locale, e.g. `/pt/blog`. */
export function localizedPath(locale: Locale, path = ''): string {
  const suffix = path === '' || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${LOCALE_SEGMENT[locale]}${suffix}`;
}

/** Reads the locale from the first path segment, or null when unsupported. */
export function localeFromPathname(pathname: string): Locale | null {
  return localeFromSegment(pathname.split('/')[1]);
}

/** Swaps the locale segment of a pathname, preserving the rest of the path. */
export function replaceLocaleInPath(pathname: string, locale: Locale): string {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const segments = normalized.split('/');

  if (segments.length > 1 && localeFromSegment(segments[1])) {
    segments[1] = LOCALE_SEGMENT[locale];
    return segments.join('/');
  }

  return localizedPath(locale, normalized);
}

/** Equivalent localized paths for every supported locale. */
export function localizedAlternatePaths(path = ''): Record<Locale, string> {
  return { en: localizedPath('en', path), br: localizedPath('br', path), es: localizedPath('es', path) };
}
