import { describe, expect, it } from 'vitest';

import { resolveMissingRoute } from '@/modules/not-found/lib/missing-route';

describe('resolveMissingRoute', () => {
  it('marks the tail after blog and points at the localized blog branch', () => {
    expect(resolveMissingRoute('/en/blog/typo', 'en')).toEqual({
      displayPath: '/en/blog/typo',
      matched: '/en/blog/',
      missed: 'typo',
      branch: '/en/blog',
    });
  });

  it('keeps nested missing segments together in the failed tail', () => {
    expect(resolveMissingRoute('/es/blog/nope/deeper', 'es')).toEqual({
      displayPath: '/es/blog/nope/deeper',
      matched: '/es/blog/',
      missed: 'nope/deeper',
      branch: '/es/blog',
    });
  });

  it('points localized non-blog paths at the locale home branch', () => {
    expect(resolveMissingRoute('/br/typo', 'br')).toEqual({
      displayPath: '/br/typo',
      matched: '/br/',
      missed: 'typo',
      branch: '/br',
    });
  });

  it('points bare and unsupported-locale paths at the default locale home', () => {
    expect(resolveMissingRoute('/missing', 'en')).toEqual({
      displayPath: '/missing',
      matched: '',
      missed: '/missing',
      branch: '/en',
    });
    expect(resolveMissingRoute('/fr/typo', 'en')).toEqual({
      displayPath: '/fr/typo',
      matched: '',
      missed: '/fr/typo',
      branch: '/en',
    });
  });

  it('caps long paths for display', () => {
    const longPath = `/en/blog/${'a'.repeat(100)}`;
    const route = resolveMissingRoute(longPath, 'en');

    expect(route.displayPath).toHaveLength(64);
    expect(route.displayPath.endsWith('…')).toBe(true);
    expect(route.branch).toBe('/en/blog');
  });
});
