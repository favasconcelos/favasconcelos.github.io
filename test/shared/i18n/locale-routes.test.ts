import { describe, expect, it } from 'vitest';

import { localeFromPathname, localeFromSegment, localizedAlternatePaths, localizedPath, localeSegment, replaceLocaleInPath } from '@/shared/i18n/locale-routes';

describe('locale routes', () => {
  it('maps internal locale ids to public path segments', () => {
    expect(localeSegment('en')).toBe('en');
    expect(localeSegment('br')).toBe('pt');
    expect(localeSegment('es')).toBe('es');
  });

  it('maps public segments back to internal locale ids', () => {
    expect(localeFromSegment('en')).toBe('en');
    expect(localeFromSegment('pt')).toBe('br');
    expect(localeFromSegment('es')).toBe('es');
    expect(localeFromSegment('br')).toBeNull();
    expect(localeFromSegment('fr')).toBeNull();
    expect(localeFromSegment(undefined)).toBeNull();
  });

  it('builds localized paths without doubling slashes', () => {
    expect(localizedPath('en')).toBe('/en');
    expect(localizedPath('br')).toBe('/pt');
    expect(localizedPath('br', '/blog/hello-world')).toBe('/pt/blog/hello-world');
    expect(localizedPath('es', 'blog')).toBe('/es/blog');
  });

  it('reads the locale from a pathname', () => {
    expect(localeFromPathname('/pt/blog')).toBe('br');
    expect(localeFromPathname('/es')).toBe('es');
    expect(localeFromPathname('/blog')).toBeNull();
    expect(localeFromPathname('/')).toBeNull();
  });

  it('swaps the locale segment while preserving the rest of the path', () => {
    expect(replaceLocaleInPath('/en/blog', 'br')).toBe('/pt/blog');
    expect(replaceLocaleInPath('/en/blog/', 'br')).toBe('/pt/blog');
    expect(replaceLocaleInPath('/pt', 'es')).toBe('/es');
    expect(replaceLocaleInPath('/blog', 'br')).toBe('/pt/blog');
  });

  it('builds equivalent alternate paths for every locale', () => {
    expect(localizedAlternatePaths('/blog')).toEqual({ en: '/en/blog', br: '/pt/blog', es: '/es/blog' });
  });
});
