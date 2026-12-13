import { logger, metrics } from '@sentry/react';

import type { Locale } from '@/shared/i18n/types';

/** Tracks a color theme change and the resulting preference. */
export function trackThemeChange(theme: 'light' | 'dark'): void {
  metrics.count('theme_change', 1, { attributes: { theme } });
  metrics.gauge('theme_dark', theme === 'dark' ? 1 : 0);
  logger.info('Theme changed', { theme });
}

/** Tracks a site language change. */
export function trackLocaleChange(locale: Locale): void {
  metrics.count('locale_change', 1, { attributes: { locale } });
  logger.info('Language changed', { locale });
}

/** Tracks a blog post view with its reading time. */
export function trackPostView(postSlug: string, readingTimeMinutes: number): void {
  metrics.count('blog_post_view', 1, { attributes: { post_slug: postSlug } });
  logger.info('Blog post viewed', { post_slug: postSlug, reading_time_minutes: readingTimeMinutes });
}

/** Tracks a client-side 404; the raw path stays in the log, not in a metric attribute. */
export function trackNotFound(path: string): void {
  metrics.count('page_not_found', 1);
  logger.warn('Page not found', { path });
}
