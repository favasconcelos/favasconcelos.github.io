import { describe, expect, it } from 'vitest';

import { buildPageMeta } from '@/shared/lib/page-meta';

const localAlternates = (path: string) => ({ en: `/en${path}`, br: `/pt${path}`, es: `/es${path}` });

describe('buildPageMeta', () => {
  it('builds localized title, description, social, canonical and hreflang tags', () => {
    const meta = buildPageMeta({
      locale: 'br',
      title: 'Blog — Felipe Vasconcelos',
      description: 'Notas sobre engenharia.',
      path: '/pt/blog',
      ogTitle: 'Blog — Felipe Vasconcelos',
      ogDescription: 'Descrição social.',
      twitterTitle: 'Twitter title',
      twitterDescription: 'Twitter description',
      alternates: localAlternates('/blog'),
    });

    expect(meta).toContainEqual({ title: 'Blog — Felipe Vasconcelos' });
    expect(meta).toContainEqual({ name: 'description', content: 'Notas sobre engenharia.' });
    expect(meta).toContainEqual({ property: 'og:title', content: 'Blog — Felipe Vasconcelos' });
    expect(meta).toContainEqual({ property: 'og:description', content: 'Descrição social.' });
    expect(meta).toContainEqual({ property: 'og:type', content: 'website' });
    expect(meta).toContainEqual({ property: 'og:url', content: 'https://avasconcelos.com/pt/blog' });
    expect(meta).toContainEqual({ property: 'og:locale', content: 'pt_BR' });
    expect(meta).toContainEqual({ property: 'og:locale:alternate', content: 'en_US' });
    expect(meta).toContainEqual({ property: 'og:locale:alternate', content: 'es_ES' });
    expect(meta).toContainEqual({ name: 'twitter:title', content: 'Twitter title' });
    expect(meta).toContainEqual({ name: 'twitter:description', content: 'Twitter description' });
    expect(meta).toContainEqual({ tagName: 'link', rel: 'canonical', href: 'https://avasconcelos.com/pt/blog' });
    expect(meta).toContainEqual({ tagName: 'link', rel: 'alternate', hreflang: 'en', href: 'https://avasconcelos.com/en/blog' });
    expect(meta).toContainEqual({ tagName: 'link', rel: 'alternate', hreflang: 'pt-BR', href: 'https://avasconcelos.com/pt/blog' });
    expect(meta).toContainEqual({ tagName: 'link', rel: 'alternate', hreflang: 'es', href: 'https://avasconcelos.com/es/blog' });
    expect(meta).toContainEqual({ tagName: 'link', rel: 'alternate', hreflang: 'x-default', href: 'https://avasconcelos.com/en/blog' });
  });

  it('includes article metadata, omits canonical for noindex pages and omits alternates when absent', () => {
    const article = buildPageMeta({
      locale: 'en',
      title: 'Post',
      description: 'Summary',
      path: '/en/blog/post',
      type: 'article',
      article: { publishedTime: '2026-12-13T00:00:00Z', tags: ['meta'] },
    });

    expect(article).toContainEqual({ property: 'og:type', content: 'article' });
    expect(article).toContainEqual({ property: 'article:published_time', content: '2026-12-13T00:00:00Z' });
    expect(article).toContainEqual({ property: 'article:tag', content: 'meta' });
    expect(article.some((descriptor) => 'tagName' in descriptor && descriptor.rel === 'alternate')).toBe(false);

    const notFound = buildPageMeta({
      locale: 'en',
      title: 'Page not found',
      description: 'Missing',
      path: '/en/404',
      noindex: true,
    });

    expect(notFound).toContainEqual({ name: 'robots', content: 'noindex' });
    expect(notFound.some((descriptor) => 'tagName' in descriptor && descriptor.tagName === 'link' && descriptor.rel === 'canonical')).toBe(false);
  });
});
