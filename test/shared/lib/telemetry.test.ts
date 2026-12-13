import { logger, metrics } from '@sentry/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { trackLocaleChange, trackNotFound, trackPostView, trackThemeChange } from '@/shared/lib/telemetry';

vi.mock('@sentry/react', () => ({
  logger: { info: vi.fn(), warn: vi.fn() },
  metrics: { count: vi.fn(), gauge: vi.fn() },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('trackThemeChange', () => {
  it('records the changed theme as a count and gauge', () => {
    trackThemeChange('dark');

    expect(metrics.count).toHaveBeenCalledWith('theme_change', 1, { attributes: { theme: 'dark' } });
    expect(metrics.gauge).toHaveBeenCalledWith('theme_dark', 1);
    expect(logger.info).toHaveBeenCalledWith('Theme changed', { theme: 'dark' });
  });

  it('records light as a zero dark-theme gauge', () => {
    trackThemeChange('light');

    expect(metrics.gauge).toHaveBeenCalledWith('theme_dark', 0);
  });
});

describe('trackLocaleChange', () => {
  it('records the selected locale', () => {
    trackLocaleChange('br');

    expect(metrics.count).toHaveBeenCalledWith('locale_change', 1, { attributes: { locale: 'br' } });
    expect(logger.info).toHaveBeenCalledWith('Language changed', { locale: 'br' });
  });
});

describe('trackPostView', () => {
  it('records the slug and reading time', () => {
    trackPostView('hello-world', 4);

    expect(metrics.count).toHaveBeenCalledWith('blog_post_view', 1, { attributes: { post_slug: 'hello-world' } });
    expect(logger.info).toHaveBeenCalledWith('Blog post viewed', { post_slug: 'hello-world', reading_time_minutes: 4 });
  });
});

describe('trackNotFound', () => {
  it('records the 404 without putting the path in metric attributes', () => {
    trackNotFound('/missing');

    expect(metrics.count).toHaveBeenCalledWith('page_not_found', 1);
    expect(logger.warn).toHaveBeenCalledWith('Page not found', { path: '/missing' });
  });
});
