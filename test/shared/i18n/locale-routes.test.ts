import { describe, expect, it } from 'vitest';

import { isLocaleSegment, localeFromPathname, localeFromSegment, localizedPath, pathWithoutLocale, switchLocalePath } from '@/shared/i18n/locale-routes';
import { SUPPORTED_LOCALES } from '@/shared/i18n/types';

describe('locale routes', () => {
  it('uses the supported locale ids as public URL segments', () => {
    expect(SUPPORTED_LOCALES).toEqual(['en', 'br', 'es']);
    expect(isLocaleSegment('br')).toBe(true);
    expect(isLocaleSegment('pt')).toBe(false);
    expect(localeFromSegment('br')).toBe('br');
    expect(localeFromSegment('pt')).toBeUndefined();
    expect(localeFromPathname('/es/blog')).toBe('es');
    expect(localeFromPathname('/blog')).toBeUndefined();
  });

  it('builds locale-prefixed paths', () => {
    expect(localizedPath('en')).toBe('/en');
    expect(localizedPath('br', '/blog')).toBe('/br/blog');
    expect(localizedPath('es', '/blog/hello-world')).toBe('/es/blog/hello-world');
  });

  it('strips and switches locale prefixes while preserving the rest of the path', () => {
    expect(pathWithoutLocale('/br/blog')).toBe('blog');
    expect(switchLocalePath('/en/blog/hello-world', 'br')).toBe('/br/blog/hello-world');
    expect(switchLocalePath('/es', 'en')).toBe('/en');
    expect(switchLocalePath('/blog', 'es')).toBe('/es/blog');
  });
});
