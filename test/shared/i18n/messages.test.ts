import { describe, expect, it } from 'vitest';

import { getMessages, preloadLocale } from '@/shared/i18n/messages';

describe('locale messages', () => {
  it('returns messages synchronously', () => {
    expect(getMessages('br').skipToContent).toBe('Pular para o conteúdo');
  });

  it('resolves the same cached messages asynchronously', async () => {
    const first = await preloadLocale('br');
    const second = await preloadLocale('br');

    expect(first).toBe(getMessages('br'));
    expect(second).toBe(first);
    expect(first.skipToContent.length).toBeGreaterThan(0);
  });
});
