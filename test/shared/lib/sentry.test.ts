import * as Sentry from '@sentry/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getSentryDsn, isDev } from '@/shared/config/env';
import { initSentry } from '@/shared/lib/sentry';

vi.mock('@sentry/react', () => ({
  init: vi.fn(),
  browserProfilingIntegration: vi.fn(() => ({ name: 'profiling' })),
}));

vi.mock('@sentry/react/react-router', () => ({
  reactRouterBrowserTracingIntegration: vi.fn(() => ({ name: 'routing' })),
}));

vi.mock('@/shared/config/env', () => ({
  getSentryDsn: vi.fn(),
  isDev: vi.fn(),
}));

const mockedDsn = vi.mocked(getSentryDsn);
const mockedIsDev = vi.mocked(isDev);

beforeEach(() => {
  vi.clearAllMocks();
});

describe('initSentry', () => {
  it('does nothing without a DSN', () => {
    mockedDsn.mockReturnValue('');

    initSentry();

    expect(Sentry.init).not.toHaveBeenCalled();
  });

  it('initializes Sentry with production sampling when a DSN is set', () => {
    mockedDsn.mockReturnValue('https://public@sentry.example/1');
    mockedIsDev.mockReturnValue(false);

    initSentry();

    expect(Sentry.init).toHaveBeenCalledWith({
      dsn: 'https://public@sentry.example/1',
      environment: 'production',
      integrations: [{ name: 'routing' }, { name: 'profiling' }],
      tracesSampleRate: 0.1,
      profileSessionSampleRate: 1,
      profileLifecycle: 'trace',
      dataCollection: { userInfo: false },
    });
  });

  it('samples every trace in development', () => {
    mockedDsn.mockReturnValue('https://public@sentry.example/1');
    mockedIsDev.mockReturnValue(true);

    initSentry();

    expect(Sentry.init).toHaveBeenCalledWith(expect.objectContaining({ environment: 'development', tracesSampleRate: 1 }));
  });
});
