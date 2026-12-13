import { afterEach, describe, expect, it, vi } from 'vitest';

import { getSentryDsn, isDev } from '@/shared/config/env';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('getSentryDsn', () => {
  it('uses the configured VITE_SENTRY_DSN', () => {
    vi.stubEnv('VITE_SENTRY_DSN', 'https://public@example.com/42');

    expect(getSentryDsn()).toBe('https://public@example.com/42');
  });

  it('falls back to the public project DSN', () => {
    expect(getSentryDsn()).toMatch(/^https:\/\/.+@.+\.ingest\.de\.sentry\.io\/.+$/);
  });

  it('returns an empty string when monitoring is explicitly disabled', () => {
    vi.stubEnv('VITE_SENTRY_DSN', '');

    expect(getSentryDsn()).toBe('');
  });
});

describe('isDev', () => {
  it('reports a boolean for the current build mode', () => {
    expect(typeof isDev()).toBe('boolean');
  });
});
