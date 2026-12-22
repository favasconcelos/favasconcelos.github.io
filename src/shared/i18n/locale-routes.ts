import type { Locale } from '@/shared/i18n/types';

/** Public URL locale segments. The internal `br` id is served under `/pt`. */
export const PUBLIC_LOCALES = ['en', 'pt', 'es'] as const;

export type PublicLocale = (typeof PUBLIC_LOCALES)[number];

const PUBLIC_TO_LOCALE: Record<PublicLocale, Locale> = { en: 'en', pt: 'br', es: 'es' };
const LOCALE_TO_PUBLIC: Record<Locale, PublicLocale> = { en: 'en', br: 'pt', es: 'es' };

/** Narrows a value to a supported public locale segment. */
export function isPublicLocale(value: unknown): value is PublicLocale {
  return typeof value === 'string' && PUBLIC_LOCALES.includes(value as PublicLocale);
}

/** Maps a public URL segment (`en`/`pt`/`es`) to its internal locale id. */
export function localeFromPublicSegment(value: string | undefined): Locale | undefined {
  return isPublicLocale(value) ? PUBLIC_TO_LOCALE[value] : undefined;
}

/** Maps an internal locale id to its public URL segment. */
export function publicSegmentFromLocale(locale: Locale): PublicLocale {
  return LOCALE_TO_PUBLIC[locale];
}

/** Builds a locale-prefixed URL path from an unprefixed path. */
export function localizedPath(locale: Locale, path = ''): string {
  const segment = LOCALE_TO_PUBLIC[locale];
  if (!path || path === '/') return `/${segment}`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `/${segment}${normalized}`;
}

/** Extracts the internal locale id from a pathname, or undefined when absent. */
export function localeFromPathname(pathname: string): Locale | undefined {
  const segment = pathname.split('/')[1];
  return localeFromPublicSegment(segment);
}

/** Returns the pathname with its leading locale segment removed. */
export function pathWithoutLocale(pathname: string): string {
  const segments = pathname.split('/');
  if (isPublicLocale(segments[1])) return segments.slice(2).join('/');
  return pathname.replace(/^\/+/, '');
}

/** Replaces (or adds) the locale segment while preserving the rest of the pathname. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const segment = LOCALE_TO_PUBLIC[locale];
  const segments = pathname.split('/');
  if (isPublicLocale(segments[1])) {
    segments[1] = segment;
    return segments.join('/') || `/${segment}`;
  }
  const suffix = pathname === '/' || pathname === '' ? '' : pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `/${segment}${suffix}`;
}
