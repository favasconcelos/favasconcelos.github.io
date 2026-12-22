import { describe, expect, it } from 'vitest';

import { PUBLIC_LOCALES, localeFromPathname, localeFromPublicSegment, localizedPath, pathWithoutLocale, publicSegmentFromLocale, switchLocalePath } from '@/shared/i18n/locale-routes';

describe('locale routes', () => {
  it('maps internal locale ids to public segments', () => {
    expect(PUBLIC_LOCALES).toEqual(['en', 'pt', 'es']);
    expect(publicSegmentFromLocale('br')).toBe('pt');
    expect(localeFromPublicSegment('pt')).toBe('br');
    expect(localeFromPublicSegment('br')).toBeUndefined();
    expect(localeFromPathname('/es/blog')).toBe('es');
    expect(localeFromPathname('/blog')).toBeUndefined();
  });

  it('builds locale-prefixed paths', () => {
    expect(localizedPath('en')).toBe('/en');
    expect(localizedPath('br', '/blog')).toBe('/pt/blog');
    expect(localizedPath('es', '/blog/hello-world')).toBe('/es/blog/hello-world');
  });

  it('strips and switches locale prefixes while preserving the rest of the path', () => {
    expect(pathWithoutLocale('/pt/blog')).toBe('blog');
    expect(switchLocalePath('/en/blog/hello-world', 'br')).toBe('/pt/blog/hello-world');
    expect(switchLocalePath('/es', 'en')).toBe('/en');
    expect(switchLocalePath('/blog', 'es')).toBe('/es/blog');
  });
});
