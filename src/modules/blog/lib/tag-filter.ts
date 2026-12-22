const ACTIVE_TAG_CLASSES = ['border-accent', 'bg-accent/15', 'text-accent'];
const INACTIVE_TAG_CLASSES = ['border-border', 'text-text-muted', 'hover:border-accent', 'hover:text-accent'];

/** Returns whether a post with `tags` matches the active tag filter. */
export function postMatchesTag(tags: string[], activeTag: string | null): boolean {
  return activeTag === null || activeTag === '' || tags.includes(activeTag);
}

function readTags(value: string | undefined): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((tag): tag is string => typeof tag === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Applies the `?tag=` query filter to the statically rendered blog index and
 * keeps it in sync with tag links, the clear link and browser history.
 */
export function initTagFilter(root: Document = document): () => void {
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-post-item]'));
  const tagLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-tag-link]'));
  const clearLink = root.querySelector<HTMLAnchorElement>('[data-clear-filter]');
  const emptyState = root.querySelector<HTMLElement>('[data-empty-state]');

  const apply = () => {
    const activeTag = new URLSearchParams(window.location.search).get('tag');
    let visibleCount = 0;

    for (const item of items) {
      const matches = postMatchesTag(readTags(item.dataset.tags), activeTag);
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    for (const link of tagLinks) {
      const active = activeTag !== null && link.dataset.tag === activeTag;
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      link.classList.remove(...(active ? INACTIVE_TAG_CLASSES : ACTIVE_TAG_CLASSES));
      link.classList.add(...(active ? ACTIVE_TAG_CLASSES : INACTIVE_TAG_CLASSES));
    }

    if (clearLink) clearLink.hidden = activeTag === null || activeTag === '';
    if (emptyState) emptyState.hidden = visibleCount > 0;
  };

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-tag-link], a[data-clear-filter]') : null;
    if (!target || target.pathname !== window.location.pathname) return;

    event.preventDefault();
    window.history.pushState(null, '', `${target.pathname}${target.search}`);
    apply();
  };

  const onPopState = () => apply();

  apply();
  root.addEventListener('click', onClick);
  window.addEventListener('popstate', onPopState);

  return () => {
    root.removeEventListener('click', onClick);
    window.removeEventListener('popstate', onPopState);
  };
}
