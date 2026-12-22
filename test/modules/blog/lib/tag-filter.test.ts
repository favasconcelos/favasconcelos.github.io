import { describe, expect, it } from 'vitest';

import { postMatchesTag } from '@/modules/blog/lib/tag-filter';

describe('postMatchesTag', () => {
  it('matches every post when no tag filter is active', () => {
    expect(postMatchesTag(['tooling'], null)).toBe(true);
    expect(postMatchesTag([], '')).toBe(true);
  });

  it('requires the active tag to be present', () => {
    expect(postMatchesTag(['cli', 'tooling'], 'tooling')).toBe(true);
    expect(postMatchesTag(['cli'], 'tooling')).toBe(false);
    expect(postMatchesTag([], 'tooling')).toBe(false);
  });
});
