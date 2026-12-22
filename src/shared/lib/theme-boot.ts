/** Shared theme constants and the pre-paint boot script. */

export const THEME_STORAGE_KEY = 'theme';

export type Theme = 'light' | 'dark';

/** Matches the theme colors in the pre-paint script and token stylesheet. */
export const THEME_COLORS: Record<Theme, string> = { light: '#f8f7f2', dark: '#0f1117' };

/**
 * Runs before body paint so the persisted/system theme never flashes.
 * Static prerendered pages cannot read localStorage during rendering, so this
 * tiny script is emitted once by the root route's `ScriptOnce`; reading a
 * cookie on the server would require moving off static Pages to runtime SSR.
 */
export const THEME_INIT_SCRIPT = `(function () {
  let stored = null;
  try {
    stored = localStorage.getItem('${THEME_STORAGE_KEY}');
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = stored === 'dark' || (stored !== 'light' && prefersDark);
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', isDark ? '${THEME_COLORS.dark}' : '${THEME_COLORS.light}');
  }
})();`;
