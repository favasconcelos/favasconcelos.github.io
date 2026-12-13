import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'theme';
type Theme = 'light' | 'dark';

type UseThemeResult = {
  theme: Theme;
  toggleTheme: () => void;
};

/** Matches the theme colors in `index.html`'s pre-paint script. */
const THEME_COLORS: Record<Theme, string> = { light: '#f8f7f2', dark: '#0f1117' };

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function persistTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors (e.g. private mode).
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

/** Reads and persists the active color theme, following the OS until the user chooses. */
export function useTheme(): UseThemeResult {
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme() ?? getSystemTheme());
  const hasStoredTheme = useRef(getStoredTheme() !== null);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Follow OS changes until the user picks a theme explicitly.
  useEffect(() => {
    if (hasStoredTheme.current) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (hasStoredTheme.current) return;
      setTheme(event.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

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
