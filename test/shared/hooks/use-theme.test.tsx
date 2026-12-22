import { act, fireEvent, render, screen } from '@testing-library/react';
import type { JSX } from 'react';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useTheme } from '@/shared/hooks/use-theme';

function ThemeProbe(): JSX.Element {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <p>{theme}</p>
      <button onClick={toggleTheme}>Toggle theme</button>
    </>
  );
}

function createMediaQueryList(matches: boolean) {
  return {
    matches,
    media: '(prefers-color-scheme: dark)',
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as unknown as MediaQueryList;
}

beforeEach(() => {
  document.head.querySelector('meta[name="theme-color"]')?.remove();
  vi.mocked(window.matchMedia).mockImplementation(() => createMediaQueryList(false));
});

describe('useTheme', () => {
  it('renders a deterministic server state so hydration can sync after mount', () => {
    localStorage.setItem('theme', 'dark');

    const html = renderToString(<ThemeProbe />);

    expect(html).toContain('light');
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('uses the stored theme and updates the theme-color meta', () => {
    localStorage.setItem('theme', 'dark');
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.append(meta);

    render(<ThemeProbe />);

    expect(screen.getByText('dark')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(meta).toHaveAttribute('content', '#0f1117');
  });

  it('falls back to the OS theme and follows changes until the user chooses', () => {
    const media = createMediaQueryList(false);
    vi.mocked(window.matchMedia).mockReturnValue(media);

    const { unmount } = render(<ThemeProbe />);

    expect(screen.getByText('light')).toBeInTheDocument();
    const listener = vi.mocked(media.addEventListener).mock.calls[0]?.[1] as (event: MediaQueryListEvent) => void;

    act(() => listener({ matches: true } as MediaQueryListEvent));
    expect(screen.getByText('dark')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(screen.getByText('light')).toBeInTheDocument();
    expect(localStorage.getItem('theme')).toBe('light');

    act(() => listener({ matches: true } as MediaQueryListEvent));
    expect(screen.getByText('light')).toBeInTheDocument();

    unmount();

    expect(media.removeEventListener).toHaveBeenCalledWith('change', listener);
  });

  it('starts dark when the OS prefers dark and follows it back to light', () => {
    const media = createMediaQueryList(true);
    vi.mocked(window.matchMedia).mockReturnValue(media);

    const { unmount } = render(<ThemeProbe />);

    expect(screen.getByText('dark')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('dark');

    const listener = vi.mocked(media.addEventListener).mock.calls[0]?.[1] as (event: MediaQueryListEvent) => void;
    act(() => listener({ matches: false } as MediaQueryListEvent));

    expect(screen.getByText('light')).toBeInTheDocument();

    unmount();

    expect(media.removeEventListener).toHaveBeenCalledWith('change', listener);
  });

  it('falls back to the OS theme when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    render(<ThemeProbe />);

    expect(screen.getByText('light')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('keeps the theme change when storage cannot be written', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    render(<ThemeProbe />);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));

    expect(screen.getByText('dark')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
