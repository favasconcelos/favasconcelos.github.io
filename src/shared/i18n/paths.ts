import { HTML_LANG, LOCALE_BY_SEGMENT, LOCALE_SEGMENT, SUPPORTED_LOCALES, type Locale } from '@/shared/i18n/types';

/** Resolves a public URL segment (`en`, `pt`, `es`) to its internal locale id. */
export function localeFromSegment(segment: string | undefined): Locale | null {
  if (!segment) return null;
  return LOCALE_BY_SEGMENT[segment] ?? null;
}

/** Returns the public URL segment for an internal locale id. */
export function segmentForLocale(locale: Locale): string {
  return LOCALE_SEGMENT[locale];
}

/** Returns the public path for a route path within a locale, e.g. `en` + `/blog` -> `/en/blog`. */
export function localizedPath(locale: Locale, routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const suffix = normalized === '/' ? '' : normalized;
  return `/${segmentForLocale(locale)}${suffix}`;
}

/** Maps the locale-agnostic route path of every supported locale. */
export function alternatePaths(routePath: string): Array<{ locale: Locale; hreflang: string; path: string }> {
  return SUPPORTED_LOCALES.map((locale) => ({ locale, hreflang: HTML_LANG[locale], path: localizedPath(locale, routePath) }));
}

/** Replaces the leading locale segment of a pathname, preserving the rest of the path. */
export function swapLocalePath(pathname: string, locale: Locale): string {
  const parts = pathname.split('/').filter(Boolean);
  const first = parts[0];

  if (first && LOCALE_BY_SEGMENT[first]) {
    parts[0] = segmentForLocale(locale);
  } else {
    parts.unshift(segmentForLocale(locale));
  }

  return `/${parts.join('/')}`;
}
