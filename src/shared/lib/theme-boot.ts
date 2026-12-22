/** Shared theme constants and the pre-paint boot script. */

export const THEME_STORAGE_KEY = 'theme';

export type Theme = 'light' | 'dark';

/** Matches the theme colors in the pre-paint script and token stylesheet. */
export const THEME_COLORS: Record<Theme, string> = { light: '#f8f7f2', dark: '#0f1117' };

/** Runs before body paint so the persisted/system theme never flashes. */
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

/** Fallback style for browsers without JS: reveal sections stay visible. */
export const NO_JS_REVEAL_STYLE = '.reveal,.reveal-left,.reveal-right{opacity:1;transform:none}';
