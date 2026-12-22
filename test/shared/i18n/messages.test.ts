import { describe, expect, it } from 'vitest';

import { getMessages } from '@/shared/i18n/messages';

describe('getMessages', () => {
  it('returns the same synchronous message tree for each locale', () => {
    const first = getMessages('br');
    const second = getMessages('br');

    expect(second).toBe(first);
    expect(first.skipToContent.length).toBeGreaterThan(0);
    expect(getMessages('en').skipToContent).toBe('Skip to content');
    expect(getMessages('es').skipToContent).toBe('Saltar al contenido');
  });
});
