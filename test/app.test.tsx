import { createMemoryHistory, createRouter } from '@tanstack/react-router';
import { createTestQueryClient } from '@test/render';
import { describe, expect, it } from 'vitest';

import { routeTree } from '@/routeTree.gen';

function createAppRouter(route: string) {
  const queryClient = createTestQueryClient();
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [route] }),
    context: { queryClient },
  });
  return { router, queryClient };
}

describe('app routes', () => {
  it('redirects the root to /en', async () => {
    const { router } = createAppRouter('/');

    await router.load();

    expect(router.state.location.pathname).toBe('/en');
  });

  it('redirects legacy blog URLs to /en/blog, preserving search params', async () => {
    const { router } = createAppRouter('/blog?tag=tooling');

    await router.load();

    expect(router.state.location.pathname).toBe('/en/blog');
    expect(router.state.location.search).toEqual({ tag: 'tooling' });
  });

  it('loads post metadata and body through the localized post route loader', async () => {
    const { router } = createAppRouter('/pt/blog/hello-world');

    await router.load();

    const match = router.state.matches.at(-1);
    const loaderData = match?.loaderData as { post?: { slug: string }; body?: string } | undefined;

    expect(match?.params).toMatchObject({ locale: 'pt', slug: 'hello-world' });
    expect(loaderData?.post?.slug).toBe('hello-world');
    expect(loaderData?.body).toContain('Why a blog');
  });

  it('loads localized blog index data and search validation', async () => {
    const { router } = createAppRouter('/es/blog?tag=tooling');

    await router.load();

    const match = router.state.matches.at(-1);
    const loaderData = match?.loaderData as { posts?: Array<{ tags: string[] }>; tags?: string[] } | undefined;

    expect(match?.search).toEqual({ tag: 'tooling' });
    expect(loaderData?.posts?.length).toBeGreaterThan(0);
    expect(loaderData?.tags).toContain('tooling');
  });

  it('rejects unsupported locale segments as not found', async () => {
    const { router } = createAppRouter('/fr');

    await router.load();

    expect(router.state.matches.some((match) => match.status === 'notFound' || match._notFound)).toBe(true);
  });
});
