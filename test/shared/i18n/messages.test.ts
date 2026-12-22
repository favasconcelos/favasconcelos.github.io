import { describe, expect, it } from 'vitest';

import { getMessages } from '@/shared/i18n/messages';

describe('locale messages', () => {
  it('returns messages synchronously for every supported locale', () => {
    expect(getMessages('br').skipToContent).toBe('Pular para o conteúdo');
    expect(getMessages('en').skipToContent).toBe('Skip to content');
    expect(getMessages('es').skipToContent).toBe('Saltar al contenido');
  });
});
