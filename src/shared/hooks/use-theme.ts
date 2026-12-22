import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'theme';
type Theme = 'light' | 'dark';

type UseThemeResult = {
  theme: Theme;
  toggleTheme: () => void;
};

/** Matches the theme colors in the pre-paint script. */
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
  // Render the light default during SSR and hydration, then sync from storage/system
  // after mount. The pre-paint script already set the real `data-theme` attribute.
  const [theme, setTheme] = useState<Theme>('light');
  const [initialized, setInitialized] = useState(false);
  const hasStoredTheme = useRef(false);

  useEffect(() => {
    const stored = getStoredTheme();
    hasStoredTheme.current = stored !== null;
    setTheme(stored ?? getSystemTheme());
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    applyTheme(theme);
  }, [theme, initialized]);

  // Follow OS changes until the user picks a theme explicitly.
  useEffect(() => {
    if (!initialized || hasStoredTheme.current) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (hasStoredTheme.current) return;
      setTheme(event.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [initialized]);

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
