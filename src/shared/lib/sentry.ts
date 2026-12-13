import * as Sentry from '@sentry/react';
import { reactRouterBrowserTracingIntegration } from '@sentry/react/react-router';

import { getSentryDsn, isDev } from '@/shared/config/env';

/** Initializes Sentry error and performance monitoring. No-op without a DSN. */
export function initSentry(): void {
  const dsn = getSentryDsn();

  if (!dsn) {
    return;
  }

  Sentry.init({
    dsn,
    environment: isDev() ? 'development' : 'production',
    integrations: [reactRouterBrowserTracingIntegration()],
    tracesSampleRate: isDev() ? 1 : 0.1,
    dataCollection: { userInfo: false },
  });
}
