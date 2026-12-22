import { useCallback, useEffect, useRef, useState } from 'react';

import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from '@/shared/lib/theme-boot';

type UseThemeResult = {
  theme: Theme;
  toggleTheme: () => void;
};

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function persistTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors (e.g. private mode).
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

function readBootTheme(): Theme {
  const booted = document.documentElement.getAttribute('data-theme');
  if (booted === 'light' || booted === 'dark') return booted;
  return getStoredTheme() ?? getSystemTheme();
}

/** Reads and persists the active color theme, following the OS until the user chooses. */
export function useTheme(): UseThemeResult {
  // First render is deterministic for SSR and hydration; the boot script
  // already painted the right colors, and effects sync the control state.
  const [theme, setTheme] = useState<Theme>('light');
  const [ready, setReady] = useState(false);
  const hasStoredTheme = useRef(false);

  useEffect(() => {
    const initial = readBootTheme();
    hasStoredTheme.current = getStoredTheme() !== null;
    applyTheme(initial);
    setTheme(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    applyTheme(theme);
  }, [ready, theme]);

  // Follow OS changes until the user picks a theme explicitly.
  useEffect(() => {
    if (!ready || hasStoredTheme.current) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (hasStoredTheme.current) return;
      setTheme(event.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [ready]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      hasStoredTheme.current = true;
      persistTheme(next);
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
