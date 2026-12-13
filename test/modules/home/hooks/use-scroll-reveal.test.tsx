import { act, render } from '@testing-library/react';
import type { JSX, RefObject } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { useScrollReveal } from '@/modules/home/hooks/use-scroll-reveal';

type IntersectionCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void;
type MutationCallback = (mutations: MutationRecord[], observer: MutationObserver) => void;

function createObservers() {
  const observe = vi.fn();
  const unobserve = vi.fn();
  const disconnect = vi.fn();
  const mutationObserve = vi.fn();
  const mutationDisconnect = vi.fn();
  let intersectionCallback: IntersectionCallback = () => undefined;
  let mutationCallback: MutationCallback = () => undefined;

  class FakeIntersectionObserver {
    observe = observe;
    unobserve = unobserve;
    disconnect = disconnect;

    constructor(callback: IntersectionCallback) {
      intersectionCallback = callback;
    }
  }

  class FakeMutationObserver {
    observe = mutationObserve;
    disconnect = mutationDisconnect;

    constructor(callback: MutationCallback) {
      mutationCallback = callback;
    }
  }

  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  vi.stubGlobal('MutationObserver', FakeMutationObserver);

  return {
    observe,
    unobserve,
    disconnect,
    mutationObserve,
    mutationDisconnect,
    intersect: (target: Element, isIntersecting = true) => intersectionCallback([{ isIntersecting, target } as IntersectionObserverEntry], {} as IntersectionObserver),
    mutate: (addedNodes: Node[]) => mutationCallback([{ addedNodes } as unknown as MutationRecord], {} as MutationObserver),
  };
}

function RevealProbe(): JSX.Element {
  const ref: RefObject<HTMLElement | null> = useScrollReveal();

  return (
    <main ref={ref}>
      <p className="reveal">Visible on scroll</p>
    </main>
  );
}

function DetachedProbe(): JSX.Element {
  useScrollReveal();

  return <p>No container</p>;
}

describe('useScrollReveal', () => {
  it('reveals intersecting elements once and disconnects both observers on unmount', () => {
    const observers = createObservers();

    const { unmount } = render(<RevealProbe />);
    const target = observers.observe.mock.calls[0]?.[0] as Element;

    expect(target).toHaveClass('reveal');

    act(() => observers.intersect(target));

    expect(target).toHaveClass('visible');
    expect(observers.unobserve).toHaveBeenCalledWith(target);

    unmount();

    expect(observers.disconnect).toHaveBeenCalled();
    expect(observers.mutationDisconnect).toHaveBeenCalled();
  });

  it('observes elements added after mount, including nested matches', () => {
    const observers = createObservers();

    render(<RevealProbe />);

    const direct = document.createElement('p');
    direct.className = 'reveal';
    const container = document.createElement('div');
    const nested = document.createElement('p');
    nested.className = 'reveal-left';
    container.append(nested);

    act(() => observers.mutate([direct, container]));

    expect(observers.observe).toHaveBeenCalledWith(direct);
    expect(observers.observe).toHaveBeenCalledWith(nested);

    const callsBeforeTextNode = observers.observe.mock.calls.length;
    act(() => observers.mutate([document.createTextNode('plain text')]));

    expect(observers.observe).toHaveBeenCalledTimes(callsBeforeTextNode);
  });

  it('leaves elements outside the viewport hidden', () => {
    const observers = createObservers();

    render(<RevealProbe />);
    const target = observers.observe.mock.calls[0]?.[0] as Element;

    act(() => observers.intersect(target, false));

    expect(target).not.toHaveClass('visible');
    expect(observers.unobserve).not.toHaveBeenCalled();
  });

  it('does nothing when the container ref is not attached', () => {
    const observers = createObservers();

    render(<DetachedProbe />);

    expect(observers.observe).not.toHaveBeenCalled();
    expect(observers.mutationObserve).not.toHaveBeenCalled();
  });
});
