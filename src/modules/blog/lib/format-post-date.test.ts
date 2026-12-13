import { describe, expect, it } from 'vitest';

import { formatPostDate } from '@/modules/blog/lib/format-post-date';

describe('formatPostDate', () => {
  it('formats an ISO date in English', () => {
    expect(formatPostDate('2026-11-04')).toBe('November 4, 2026');
  });

  it('keeps the calendar day stable across time zones', () => {
    expect(formatPostDate('2026-12-31')).toBe('December 31, 2026');
  });
});
