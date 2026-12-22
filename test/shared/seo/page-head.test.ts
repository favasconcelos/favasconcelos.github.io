import { describe, expect, it } from 'vitest';

import { buildPageHead, siteWideMeta } from '@/shared/seo/page-head';

function findMeta(meta: ReturnType<typeof buildPageHead>['meta'], key: 'name' | 'property', value: string) {
  return meta.find((tag) => tag && key in tag && tag[key] === value);
}

describe('buildPageHead', () => {
  it('builds localized canonical, social tags and hreflang alternates', () => {
    const head = buildPageHead({ locale: 'br', path: '/blog' });

    expect(head.meta).toContainEqual({ title: 'Felipe Vasconcelos — Engenheiro de Software Sênior' });
    expect(findMeta(head.meta, 'property', 'og:url')).toMatchObject({ content: 'https://avasconcelos.com/br/blog' });
    expect(findMeta(head.meta, 'property', 'og:locale')).toMatchObject({ content: 'pt_BR' });
    expect(head.links).toContainEqual({ rel: 'canonical', href: 'https://avasconcelos.com/br/blog' });
    expect(head.links).toContainEqual({ rel: 'alternate', hrefLang: 'en', href: 'https://avasconcelos.com/en/blog' });
    expect(head.links).toContainEqual({ rel: 'alternate', hrefLang: 'pt-BR', href: 'https://avasconcelos.com/br/blog' });
    expect(head.links).toContainEqual({ rel: 'alternate', hrefLang: 'es', href: 'https://avasconcelos.com/es/blog' });
    expect(head.links).toContainEqual({ rel: 'alternate', hrefLang: 'x-default', href: 'https://avasconcelos.com/en/blog' });
  });

  it('adds article metadata for posts', () => {
    const head = buildPageHead({
      locale: 'en',
      path: '/blog/hello-world',
      title: 'Hello — Felipe Vasconcelos',
      description: 'Summary.',
      type: 'article',
      publishedTime: '2026-11-04T00:00:00Z',
      tags: ['meta', 'tooling'],
    });

    expect(findMeta(head.meta, 'property', 'og:type')).toMatchObject({ content: 'article' });
    expect(findMeta(head.meta, 'property', 'article:published_time')).toMatchObject({ content: '2026-11-04T00:00:00Z' });
    expect(head.meta).toContainEqual({ property: 'article:tag', content: 'meta' });
    expect(head.meta).toContainEqual({ property: 'article:tag', content: 'tooling' });
  });

  it('marks not-found pages noindex without canonical or alternates', () => {
    const head = buildPageHead({ locale: 'en', path: '/404', title: 'Page not found', description: 'Missing.', noindex: true });

    expect(head.meta).toContainEqual({ name: 'robots', content: 'noindex' });
    expect(head.links).toEqual([]);
  });

  it('exposes shared social image metadata for the root route', () => {
    const meta = siteWideMeta();

    expect(findMeta(meta, 'property', 'og:image')).toMatchObject({ content: 'https://avasconcelos.com/og-image.png' });
    expect(findMeta(meta, 'name', 'twitter:card')).toMatchObject({ content: 'summary_large_image' });
  });
});
