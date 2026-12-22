import type { Element, Root } from 'hast';
import { describe, expect, it } from 'vitest';

import { rehypeMarkdownEnhance } from '@/modules/blog/lib/rehype-markdown-enhance';

function text(value: string) {
  return { type: 'text' as const, value };
}

describe('rehypeMarkdownEnhance', () => {
  it('adds safe external link attributes without touching internal links', () => {
    const tree: Root = {
      type: 'root',
      children: [
        {
          type: 'element',
          tagName: 'a',
          properties: { href: 'https://example.com' },
          children: [text('external')],
        },
        {
          type: 'element',
          tagName: 'a',
          properties: { href: '/blog' },
          children: [text('internal')],
        },
      ],
    };

    rehypeMarkdownEnhance()(tree);

    const [external, internal] = tree.children as Element[];
    expect(external.properties).toMatchObject({ target: '_blank', rel: ['noopener', 'noreferrer'] });
    expect(internal.properties).toEqual({ href: '/blog' });
  });

  it('adds lazy loading defaults to images and wraps tables for horizontal scrolling', () => {
    const table: Element = {
      type: 'element',
      tagName: 'table',
      properties: {},
      children: [],
    };
    const tree: Root = {
      type: 'root',
      children: [{ type: 'element', tagName: 'img', properties: { src: '/diagram.png' }, children: [] }, table],
    };

    rehypeMarkdownEnhance()(tree);

    const [image, wrapper] = tree.children as Element[];
    expect(image.properties).toMatchObject({ loading: 'lazy', decoding: 'async', alt: '' });
    expect(wrapper.tagName).toBe('div');
    expect(wrapper.properties.className).toEqual(['table-scroll']);
    expect(wrapper.children[0]).toBe(table);
  });
});
