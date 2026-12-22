import { SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';

/** Narrows a route segment to a supported locale id. */
export function isLocaleSegment(value: unknown): value is Locale {
  return typeof value === 'string' && SUPPORTED_LOCALES.includes(value as Locale);
}

/** Maps a public URL segment (`en`/`br`/`es`) to its locale id. */
export function localeFromSegment(value: string | undefined): Locale | undefined {
  return isLocaleSegment(value) ? value : undefined;
}

/** Builds a locale-prefixed URL path from an unprefixed path. */
export function localizedPath(locale: Locale, path = ''): string {
  if (!path || path === '/') return `/${locale}`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

/** Extracts the locale id from a pathname, or undefined when absent. */
export function localeFromPathname(pathname: string): Locale | undefined {
  return localeFromSegment(pathname.split('/')[1]);
}

/** Returns the pathname with its leading locale segment removed. */
export function pathWithoutLocale(pathname: string): string {
  const segments = pathname.split('/');
  if (isLocaleSegment(segments[1])) return segments.slice(2).join('/');
  return pathname.replace(/^\/+/, '');
}

/** Replaces (or adds) the locale segment while preserving the rest of the pathname. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split('/');
  if (isLocaleSegment(segments[1])) {
    segments[1] = locale;
    return segments.join('/') || `/${locale}`;
  }
  const suffix = pathname === '/' || pathname === '' ? '' : pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `/${locale}${suffix}`;
}
