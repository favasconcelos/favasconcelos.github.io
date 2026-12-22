import { useCallback, useEffect, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'theme';
type Theme = 'light' | 'dark';

type UseThemeResult = {
  theme: Theme;
  toggleTheme: () => void;
};

/** Matches the theme colors in the pre-paint script in BaseLayout. */
const THEME_COLORS: Record<Theme, string> = { light: '#f8f7f2', dark: '#0f1117' };

const listeners = new Set<() => void>();

function emitChange(): void {
  for (const listener of listeners) listener();
}

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme(): Theme | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isTheme(value) ? value : null;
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

function getDocumentTheme(): Theme | null {
  if (typeof document === 'undefined') return null;
  const value = document.documentElement.getAttribute('data-theme');
  return isTheme(value) ? value : null;
}

function getSnapshot(): Theme {
  return getDocumentTheme() ?? getStoredTheme() ?? getSystemTheme();
}

function getServerSnapshot(): Theme {
  return 'light';
}

function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

function subscribe(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);

  if (typeof window === 'undefined') {
    return () => listeners.delete(onStoreChange);
  }

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onChange = (event: MediaQueryListEvent) => {
    if (getStoredTheme() !== null) return;
    applyTheme(event.matches ? 'dark' : 'light');
    emitChange();
  };

  media.addEventListener('change', onChange);
  return () => {
    listeners.delete(onStoreChange);
    media.removeEventListener('change', onChange);
  };
}

/** Reads and persists the active color theme, following the OS until the user chooses. */
export function useTheme(): UseThemeResult {
  // `getServerSnapshot` keeps SSR/hydration markup deterministic; the pre-paint
  // script owns the initial `data-theme`, and React syncs after hydration.
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    // The pre-paint script may already have applied a stored/OS theme before
    // hydration; resolve from the document instead of overwriting it with the
    // deterministic server snapshot.
    applyTheme(getSnapshot());
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    persistTheme(next);
    applyTheme(next);
    emitChange();
  }, [theme]);

  return { theme, toggleTheme };
}
