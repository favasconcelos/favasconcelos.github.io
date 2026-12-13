import { describe, expect, it } from 'vitest';

import { HTML_LANG, isLocale, normalizeLocale } from '@/shared/i18n/types';

describe('isLocale', () => {
  it('accepts supported locale ids', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('br')).toBe(true);
    expect(isLocale('es')).toBe(true);
  });

  it('rejects BCP-47 tags and unknown values', () => {
    expect(isLocale('pt-BR')).toBe(false);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});

describe('normalizeLocale', () => {
  it('maps any Portuguese variant to the internal br id', () => {
    expect(normalizeLocale('pt-BR')).toBe('br');
    expect(normalizeLocale('pt')).toBe('br');
  });

  it('matches supported languages case-insensitively', () => {
    expect(normalizeLocale('EN-us')).toBe('en');
    expect(normalizeLocale('ES')).toBe('es');
  });

  it('falls back to English', () => {
    expect(normalizeLocale('de-DE')).toBe('en');
    expect(normalizeLocale('')).toBe('en');
  });
});

describe('HTML_LANG', () => {
  it('uses BCP-47 tags, including pt-BR for the internal br id', () => {
    expect(HTML_LANG).toEqual({ en: 'en', br: 'pt-BR', es: 'es' });
  });
});
