import { describe, expect, it } from 'vitest';

import { HTML_LANG, isLocale } from '@/shared/i18n/types';

describe('isLocale', () => {
  it('accepts supported locale ids', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('br')).toBe(true);
    expect(isLocale('es')).toBe(true);
  });

  it('rejects BCP-47 tags and unknown values', () => {
    expect(isLocale('pt-BR')).toBe(false);
    expect(isLocale('pt')).toBe(false);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});

describe('HTML_LANG', () => {
  it('uses BCP-47 tags, including pt-BR for the br locale route', () => {
    expect(HTML_LANG).toEqual({ en: 'en', br: 'pt-BR', es: 'es' });
  });
});
