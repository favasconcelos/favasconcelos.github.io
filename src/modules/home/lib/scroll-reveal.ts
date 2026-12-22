const REVEAL_SELECTOR = '.reveal, .reveal-left, .reveal-right';

/**
 * Adds `.visible` to reveal elements as they enter the viewport.
 * The CSS only hides reveal elements when JavaScript marked the document,
 * so content remains visible without JavaScript.
 */
export function initScrollReveal(root: ParentNode = document, selector = REVEAL_SELECTOR): () => void {
  const elements = Array.from(root.querySelectorAll<HTMLElement>(selector));

  if (typeof IntersectionObserver === 'undefined') {
    for (const element of elements) element.classList.add('visible');
    return () => undefined;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0, rootMargin: '0px 0px -10% 0px' },
  );

  for (const element of elements) observer.observe(element);

  return () => observer.disconnect();
}
