import * as Sentry from '@sentry/react';
import { reactRouterBrowserTracingIntegration } from '@sentry/react/react-router';

import { getSentryDsn, isDev } from '@/shared/config/env';

/** Initializes Sentry errors, tracing, logs, metrics and browser profiling. No-op without a DSN. */
export function initSentry(): void {
  const dsn = getSentryDsn();

  if (!dsn) {
    return;
  }

  Sentry.init({
    dsn,
    environment: isDev() ? 'development' : 'production',
    integrations: [
      reactRouterBrowserTracingIntegration(),
      // Chromium-only; profiles attach to sampled traces. Needs the Document-Policy header.
      Sentry.browserProfilingIntegration(),
    ],
    tracesSampleRate: isDev() ? 1 : 0.1,
    // Every session is eligible; profiles still only start on sampled traces.
    profileSessionSampleRate: 1,
    profileLifecycle: 'trace',
    dataCollection: { userInfo: false },
  });
}
