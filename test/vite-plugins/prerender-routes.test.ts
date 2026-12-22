import { describe, expect, it } from 'vitest';

import { SUPPORTED_LOCALES } from '@/shared/i18n/types';

import { buildPrerenderPages } from '../../vite-plugins/prerender-routes.ts';

describe('buildPrerenderPages', () => {
  it('lists every locale home, blog index and post plus the static 404 page', () => {
    const pages = buildPrerenderPages([{ slug: 'hello-world' }, { slug: 'second-post' }]);

    expect(SUPPORTED_LOCALES).toEqual(['en', 'br', 'es']);
    expect(pages).toHaveLength(3 * (2 + 2) + 1);
    expect(pages.map((page) => page.path)).toEqual(expect.arrayContaining(['/en', '/br', '/es', '/en/blog', '/br/blog/hello-world', '/es/blog/second-post', '/404']));
    expect(pages.find((page) => page.path === '/404')?.prerender?.outputPath).toBe('/404.html');
  });
});
