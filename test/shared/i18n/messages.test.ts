import { describe, expect, it } from 'vitest';

import { getMessages } from '@/shared/i18n/messages';

describe('getMessages', () => {
  it('returns localized messages synchronously for each locale', () => {
    expect(getMessages('en').skipToContent).toBe('Skip to content');
    expect(getMessages('br').skipToContent).toBe('Pular para o conteúdo');
    expect(getMessages('es').skipToContent).toBe('Saltar al contenido');
  });

  it('returns the same message tree for repeated calls', () => {
    expect(getMessages('br')).toBe(getMessages('br'));
  });
});
