/**
 * Pre-paint inline script: applies the stored/system theme and marks the
 * document as script-capable before first paint. The `js` class scopes the
 * initial hidden state of scroll-reveal elements, so no-JS visitors see them.
 */
export const THEME_INIT_SCRIPT = `(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch {}
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var isDark = stored === 'dark' || (stored !== 'light' && prefersDark);
  var root = document.documentElement;
  root.classList.add('js');
  root.setAttribute('data-theme', isDark ? 'dark' : 'light');
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', isDark ? '#0f1117' : '#f8f7f2');
  }
})();`;
