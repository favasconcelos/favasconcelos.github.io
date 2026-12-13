import { describe, expect, it, vi } from 'vitest';

import { detectLocale, HTML_LANG, isLocale, normalizeLocale } from '@/shared/i18n/types';

function setBrowserLanguages(languages: string[], language = languages[0] ?? 'en-US') {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages);
  vi.spyOn(navigator, 'language', 'get').mockReturnValue(language);
}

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

describe('detectLocale', () => {
  it('returns the first supported language, skipping unsupported entries', () => {
    setBrowserLanguages(['de-DE', 'es-ES', 'en-US']);

    expect(detectLocale()).toBe('es');
  });

  it('maps Portuguese to the internal br id', () => {
    setBrowserLanguages(['pt-BR', 'en-US']);

    expect(detectLocale()).toBe('br');
  });

  it('falls back to English when no browser language is supported', () => {
    setBrowserLanguages(['de-DE', 'fr-FR']);

    expect(detectLocale()).toBe('en');
  });

  it('uses the primary language when the language list is empty', () => {
    setBrowserLanguages([], 'pt-BR');

    expect(detectLocale()).toBe('br');
  });
});

describe('HTML_LANG', () => {
  it('uses BCP-47 tags, including pt-BR for the internal br id', () => {
    expect(HTML_LANG).toEqual({ en: 'en', br: 'pt-BR', es: 'es' });
  });
});
