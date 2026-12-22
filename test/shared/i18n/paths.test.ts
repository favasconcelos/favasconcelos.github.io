import { describe, expect, it } from 'vitest';

import { alternatePaths, localeFromSegment, localizedPath, segmentForLocale, swapLocalePath } from '@/shared/i18n/paths';

describe('locale segments and paths', () => {
  it('resolves public URL segments to internal locale ids', () => {
    expect(localeFromSegment('en')).toBe('en');
    expect(localeFromSegment('pt')).toBe('br');
    expect(localeFromSegment('es')).toBe('es');
    expect(localeFromSegment('fr')).toBeNull();
    expect(localeFromSegment(undefined)).toBeNull();
    expect(segmentForLocale('br')).toBe('pt');
  });

  it('prefixes locale-agnostic routes with the public locale segment', () => {
    expect(localizedPath('en', '/')).toBe('/en');
    expect(localizedPath('br', '/blog')).toBe('/pt/blog');
    expect(localizedPath('es', '/blog/hello-world')).toBe('/es/blog/hello-world');
  });

  it('lists every hreflang alternate for a route', () => {
    expect(alternatePaths('/blog/hello-world')).toEqual([
      { locale: 'en', hreflang: 'en', path: '/en/blog/hello-world' },
      { locale: 'br', hreflang: 'pt-BR', path: '/pt/blog/hello-world' },
      { locale: 'es', hreflang: 'es', path: '/es/blog/hello-world' },
    ]);
  });

  it('replaces the locale segment while preserving the rest of a pathname', () => {
    expect(swapLocalePath('/en/blog/hello-world', 'br')).toBe('/pt/blog/hello-world');
    expect(swapLocalePath('/pt', 'es')).toBe('/es');
    expect(swapLocalePath('/es/', 'en')).toBe('/en');
    expect(swapLocalePath('/missing', 'br')).toBe('/pt/missing');
  });
});
