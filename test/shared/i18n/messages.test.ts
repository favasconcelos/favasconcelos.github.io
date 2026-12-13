import { describe, expect, it } from 'vitest';

import { preloadLocale } from '@/shared/i18n/messages';

describe('preloadLocale', () => {
  it('caches the loaded messages for each locale', async () => {
    const first = await preloadLocale('br');
    const second = await preloadLocale('br');

    expect(second).toBe(first);
    expect(first.skipToContent.length).toBeGreaterThan(0);
  });
});
