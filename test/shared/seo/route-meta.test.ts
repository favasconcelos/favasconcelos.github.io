import { describe, expect, it } from 'vitest';

import { buildRouteMeta } from '@/shared/seo/route-meta';

describe('buildRouteMeta', () => {
  it('builds localized canonical, Open Graph and hreflang metadata', () => {
    const meta = buildRouteMeta({
      locale: 'br',
      routePath: '/blog/hello-world',
      title: 'Hello — Felipe Vasconcelos',
      description: 'Summary',
      type: 'article',
    });

    expect(meta.canonical).toBe('https://avasconcelos.com/pt/blog/hello-world');
    expect(meta.url).toBe('https://avasconcelos.com/pt/blog/hello-world');
    expect(meta.ogLocale).toBe('pt_BR');
    expect(meta.type).toBe('article');
    expect(meta.image).toBe('https://avasconcelos.com/og-image.png');
    expect(meta.alternates).toEqual([
      { hreflang: 'en', href: 'https://avasconcelos.com/en/blog/hello-world' },
      { hreflang: 'pt-BR', href: 'https://avasconcelos.com/pt/blog/hello-world' },
      { hreflang: 'es', href: 'https://avasconcelos.com/es/blog/hello-world' },
      { hreflang: 'x-default', href: 'https://avasconcelos.com/en/blog/hello-world' },
    ]);
  });

  it('omits canonical and alternates for noindex pages', () => {
    const meta = buildRouteMeta({
      locale: 'en',
      routePath: '/404',
      title: 'Page not found',
      description: 'Missing',
      noindex: true,
    });

    expect(meta.noindex).toBe(true);
    expect(meta.canonical).toBeNull();
    expect(meta.alternates).toEqual([]);
  });
});
