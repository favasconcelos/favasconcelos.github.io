import * as Sentry from '@sentry/react';
import type { AnyRouter } from '@tanstack/react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getSentryDsn, isDev } from '@/shared/config/env';
import { initSentry } from '@/shared/lib/sentry';

const router = {} as AnyRouter;

vi.mock('@sentry/react', () => ({
  init: vi.fn(),
  getClient: vi.fn(),
  browserProfilingIntegration: vi.fn(() => ({ name: 'profiling' })),
  tanstackRouterBrowserTracingIntegration: vi.fn(() => ({ name: 'routing' })),
}));

vi.mock('@/shared/config/env', () => ({
  getSentryDsn: vi.fn(),
  isDev: vi.fn(),
}));

const mockedDsn = vi.mocked(getSentryDsn);
const mockedIsDev = vi.mocked(isDev);

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(Sentry.getClient).mockReturnValue(undefined);
});

describe('initSentry', () => {
  it('does nothing without a DSN', () => {
    mockedDsn.mockReturnValue('');

    initSentry(router);

    expect(Sentry.init).not.toHaveBeenCalled();
  });

  it('does nothing when a client is already initialized', () => {
    mockedDsn.mockReturnValue('https://public@sentry.example/1');
    vi.mocked(Sentry.getClient).mockReturnValue({} as ReturnType<typeof Sentry.getClient>);

    initSentry(router);

    expect(Sentry.init).not.toHaveBeenCalled();
  });

  it('initializes Sentry with production sampling and TanStack Router tracing', () => {
    mockedDsn.mockReturnValue('https://public@sentry.example/1');
    mockedIsDev.mockReturnValue(false);

    initSentry(router);

    expect(Sentry.tanstackRouterBrowserTracingIntegration).toHaveBeenCalledWith(router);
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

    initSentry(router);

    expect(Sentry.init).toHaveBeenCalledWith(expect.objectContaining({ environment: 'development', tracesSampleRate: 1 }));
  });
});
