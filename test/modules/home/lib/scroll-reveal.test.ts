import { describe, expect, it, vi } from 'vitest';

import { initScrollReveal } from '@/modules/home/lib/scroll-reveal';

type IntersectionCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void;

function createObserver() {
  const observe = vi.fn();
  const unobserve = vi.fn();
  const disconnect = vi.fn();
  let callback: IntersectionCallback = () => undefined;

  class FakeIntersectionObserver {
    observe = observe;
    unobserve = unobserve;
    disconnect = disconnect;

    constructor(next: IntersectionCallback) {
      callback = next;
    }
  }

  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);

  return {
    observe,
    unobserve,
    disconnect,
    intersect: (target: Element, isIntersecting = true) => callback([{ isIntersecting, target } as IntersectionObserverEntry], {} as IntersectionObserver),
  };
}

describe('initScrollReveal', () => {
  it('observes reveal elements and reveals intersecting ones once', () => {
    const observer = createObserver();
    const root = document.createElement('div');
    const reveal = document.createElement('p');
    reveal.className = 'reveal';
    root.append(reveal);

    const cleanup = initScrollReveal(root);
    const target = observer.observe.mock.calls[0]?.[0] as Element;

    expect(target).toBe(reveal);
    observer.intersect(target);
    expect(target).toHaveClass('visible');
    expect(observer.unobserve).toHaveBeenCalledWith(target);

    cleanup();
    expect(observer.disconnect).toHaveBeenCalled();
  });

  it('leaves elements outside the viewport pending', () => {
    const observer = createObserver();
    const root = document.createElement('div');
    const reveal = document.createElement('p');
    reveal.className = 'reveal-left';
    root.append(reveal);

    initScrollReveal(root);
    const target = observer.observe.mock.calls[0]?.[0] as Element;

    observer.intersect(target, false);
    expect(target).not.toHaveClass('visible');
    expect(observer.unobserve).not.toHaveBeenCalled();
  });

  it('reveals everything when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const root = document.createElement('div');
    const reveal = document.createElement('p');
    reveal.className = 'reveal';
    root.append(reveal);

    initScrollReveal(root);

    expect(reveal).toHaveClass('visible');
  });
});
