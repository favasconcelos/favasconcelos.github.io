import { describe, expect, it } from 'vitest';

import { HTML_LANG, isLocale, LOCALE_BY_SEGMENT, LOCALE_SEGMENT, OG_LOCALE, SUPPORTED_LOCALES } from '@/shared/i18n/types';

describe('locale model', () => {
  it('lists the supported internal locale ids', () => {
    expect(SUPPORTED_LOCALES).toEqual(['en', 'br', 'es']);
  });

  it('maps internal ids to public URL segments and HTML languages', () => {
    expect(LOCALE_SEGMENT).toEqual({ en: 'en', br: 'pt', es: 'es' });
    expect(LOCALE_BY_SEGMENT).toEqual({ en: 'en', pt: 'br', es: 'es' });
    expect(HTML_LANG).toEqual({ en: 'en', br: 'pt-BR', es: 'es' });
    expect(OG_LOCALE).toEqual({ en: 'en_US', br: 'pt_BR', es: 'es_ES' });
  });
});

describe('isLocale', () => {
  it('accepts supported internal locale ids', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('br')).toBe(true);
    expect(isLocale('es')).toBe(true);
  });

  it('rejects public segments, BCP-47 tags and unknown values', () => {
    expect(isLocale('pt')).toBe(false);
    expect(isLocale('pt-BR')).toBe(false);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});
