import type { Element, Root, RootContent } from 'hast';

const isExternal = (href: string) => /^https?:\/\//.test(href);

function wrapTables(parent: Root | Element): void {
  if (!('children' in parent) || !Array.isArray(parent.children)) return;

  const nextChildren: RootContent[] = [];

  for (const child of parent.children) {
    if (child.type === 'element' && child.tagName === 'table') {
      const wrapper: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'] },
        children: [child],
      };
      wrapTables(child);
      nextChildren.push(wrapper);
      continue;
    }

    if (child.type === 'element') {
      wrapTables(child);
    }
    nextChildren.push(child);
  }

  parent.children = nextChildren;
}

function enhanceElements(node: Element): void {
  if (node.tagName === 'a') {
    const href = typeof node.properties.href === 'string' ? node.properties.href : '';
    if (isExternal(href)) {
      node.properties.target = '_blank';
      node.properties.rel = ['noopener', 'noreferrer'];
    }
  }

  if (node.tagName === 'img') {
    node.properties.loading = 'lazy';
    node.properties.decoding = 'async';
    if (node.properties.alt === undefined) node.properties.alt = '';
  }

  for (const child of node.children) {
    if (child.type === 'element') enhanceElements(child);
  }
}

/** Enhances rendered markdown with external-link safety, lazy images and scrollable tables. */
export function rehypeMarkdownEnhance() {
  return (tree: Root) => {
    wrapTables(tree);
    for (const child of tree.children) {
      if (child.type === 'element') enhanceElements(child);
    }
  };
}
