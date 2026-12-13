import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { usePageMeta, type PageMeta } from '@/shared/hooks/use-page-meta';

function MetaProbe({ meta }: { meta: PageMeta }) {
  usePageMeta(meta);
  return null;
}

const metaContent = (selector: string) => document.head.querySelector<HTMLMetaElement>(selector)?.content ?? null;

beforeEach(() => {
  document.title = 'Initial title';
  document.head.querySelectorAll('meta, link[rel="canonical"]').forEach((element) => element.remove());
});

describe('usePageMeta', () => {
  it('sets document, social and canonical metadata and restores it on unmount', () => {
    const { unmount } = render(<MetaProbe meta={{ title: 'Post', description: 'Post description', path: '/blog/post', type: 'article' }} />);

    expect(document.title).toBe('Post');
    expect(metaContent('meta[name="description"]')).toBe('Post description');
    expect(metaContent('meta[property="og:title"]')).toBe('Post');
    expect(metaContent('meta[property="og:type"]')).toBe('article');
    expect(metaContent('meta[property="og:url"]')).toBe('https://avasconcelos.com/blog/post');
    expect(metaContent('meta[name="twitter:title"]')).toBe('Post');
    expect(metaContent('meta[name="twitter:description"]')).toBe('Post description');
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://avasconcelos.com/blog/post');
    expect(metaContent('meta[name="robots"]')).toBeNull();

    unmount();

    expect(document.title).toBe('Initial title');
    expect(metaContent('meta[name="description"]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it('sets noindex, removes the canonical and restores previous values on unmount', () => {
    const description = document.createElement('meta');
    description.name = 'description';
    description.content = 'Previous description';
    document.head.append(description);

    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://avasconcelos.com/previous';
    document.head.append(canonical);

    const { unmount } = render(<MetaProbe meta={{ title: 'Page not found', description: 'Missing page', path: '/404', noindex: true }} />);

    expect(metaContent('meta[name="robots"]')).toBe('noindex');
    expect(metaContent('meta[name="description"]')).toBe('Missing page');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();

    unmount();

    expect(metaContent('meta[name="robots"]')).toBeNull();
    expect(metaContent('meta[name="description"]')).toBe('Previous description');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://avasconcelos.com/previous');
  });

  it('updates and restores an existing canonical URL', () => {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.setAttribute('href', 'https://avasconcelos.com/old');
    document.head.append(canonical);

    const { unmount } = render(<MetaProbe meta={{ title: 'New page', description: 'New page', path: '/new' }} />);

    expect(canonical.getAttribute('href')).toBe('https://avasconcelos.com/new');

    unmount();

    expect(canonical.getAttribute('href')).toBe('https://avasconcelos.com/old');
  });
});
