import { describe, expect, it } from 'vitest';

import { createQueryClient } from '@/shared/lib/query-client';

describe('createQueryClient', () => {
  it('creates an isolated query cache for each caller', () => {
    const first = createQueryClient();
    const second = createQueryClient();

    expect(first).not.toBe(second);
    expect(first.getDefaultOptions().queries?.staleTime).toBe(60_000);
  });
});
