import { describe, expect, it } from 'vitest';

import { loader as blogIndexLoader, meta as blogIndexMeta } from '@/routes/blog-index-route';
import { loader as blogPostLoader, meta as blogPostMeta } from '@/routes/blog-post-route';
import { loader as localeLayoutLoader } from '@/routes/locale-layout-route';
import { meta as notFoundMeta } from '@/routes/not-found-route';

type MetaLike = Record<string, string>;

describe('locale route validation', () => {
  it('returns the internal locale id for supported public segments', () => {
    expect(localeLayoutLoader({ params: { locale: 'en' } } as never)).toEqual({ locale: 'en' });
    expect(localeLayoutLoader({ params: { locale: 'pt' } } as never)).toEqual({ locale: 'br' });
    expect(localeLayoutLoader({ params: { locale: 'es' } } as never)).toEqual({ locale: 'es' });
  });

  it('throws a 404 Response for unknown locale segments', () => {
    expect(() => localeLayoutLoader({ params: { locale: 'fr' } } as never)).toThrow(Response);
  });
});

describe('blog route loaders', () => {
  it('loads posts metadata and tags for the index', () => {
    const data = blogIndexLoader();

    expect(data.posts.length).toBeGreaterThan(0);
    expect(data.tags.length).toBeGreaterThan(0);
  });

  it('emits localized index metadata with hreflang alternates', () => {
    const descriptors = blogIndexMeta({ params: { locale: 'pt' } } as never) as MetaLike[];

    expect(descriptors.find((descriptor) => descriptor.rel === 'canonical')?.href).toBe('https://avasconcelos.com/pt/blog');
    expect(descriptors.find((descriptor) => descriptor.hreflang === 'pt-BR')?.href).toBe('https://avasconcelos.com/pt/blog');
    expect(descriptors.find((descriptor) => descriptor.hreflang === 'x-default')?.href).toBe('https://avasconcelos.com/en/blog');
  });

  it('loads the post metadata and markdown body for a post route', async () => {
    const data = await blogPostLoader({ params: { locale: 'en', slug: 'hello-world' } } as never);

    expect(data.post?.slug).toBe('hello-world');
    expect(data.body).toContain('Why a blog');
  });

  it('returns null post and body for an unknown slug', async () => {
    await expect(blogPostLoader({ params: { locale: 'en', slug: 'missing' } } as never)).resolves.toEqual({ post: null, body: null });
  });

  it('emits article metadata with localized alternates for a post', async () => {
    const data = await blogPostLoader({ params: { locale: 'es', slug: 'hello-world' } } as never);
    const meta = blogPostMeta({ params: { locale: 'es' }, loaderData: data } as never);

    expect(meta).toContainEqual({ title: 'Hello, world ;) — Felipe Vasconcelos' });
    expect(meta).toContainEqual({ property: 'og:url', content: 'https://avasconcelos.com/es/blog/hello-world' });
    expect(meta).toContainEqual({ tagName: 'link', rel: 'alternate', hreflang: 'pt-BR', href: 'https://avasconcelos.com/pt/blog/hello-world' });
    expect(meta).toContainEqual({ property: 'article:tag', content: 'meta' });
  });

  it('emits noindex metadata when a post is missing', async () => {
    const meta = blogPostMeta({ params: { locale: 'en' }, loaderData: { post: null, body: null } } as never);

    expect(meta).toContainEqual({ name: 'robots', content: 'noindex' });
  });
});

describe('localized not-found metadata', () => {
  it('renders a noindex title in the route locale', () => {
    const meta = notFoundMeta({ params: { locale: 'pt' } } as never);

    expect(meta).toContainEqual({ title: 'Página não encontrada — Felipe Vasconcelos' });
    expect(meta).toContainEqual({ name: 'robots', content: 'noindex' });
  });
});
