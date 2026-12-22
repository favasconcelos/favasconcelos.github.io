import { captureException } from '@sentry/react';
import { useEffect, type JSX, type ReactNode } from 'react';
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, useRouteError } from 'react-router';

import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { AppErrorBoundary } from '@/shared/components/app-error-boundary';
import { Button } from '@/shared/components/button';
import { Loader } from '@/shared/components/loader';
import { SkipLink } from '@/shared/components/skip-link';
import { useRouteLocale } from '@/shared/hooks/use-route-locale';
import { I18nProvider } from '@/shared/i18n/context';
import { localizedAlternatePaths, localizedPath } from '@/shared/i18n/locale-routes';
import { getMessages } from '@/shared/i18n/messages';
import { HTML_LANG } from '@/shared/i18n/types';
import { HeaderControls } from '@/shared/layout/header-controls';
import { PageShell } from '@/shared/layout/page-shell';
import { ScrollToTop } from '@/shared/layout/scroll-to-top';
import { buildPageMeta } from '@/shared/lib/page-meta';
import { THEME_INIT_SCRIPT } from '@/shared/lib/theme-script';

import type { Route } from './+types/root';

import './index.css';

export function meta(): ReturnType<Route.MetaFunction> {
  const messages = getMessages('en');

  return buildPageMeta({
    locale: 'en',
    title: messages.meta.ogTitle,
    description: messages.meta.description,
    path: localizedPath('en'),
    ogTitle: messages.meta.ogTitle,
    ogDescription: messages.meta.ogDescription,
    twitterTitle: messages.meta.twitterTitle,
    twitterDescription: messages.meta.twitterDescription,
    alternates: localizedAlternatePaths(),
  });
}

export function Layout({ children }: { children: ReactNode }): JSX.Element {
  const locale = useRouteLocale();

  return (
    <html lang={HTML_LANG[locale]}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0f1117" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="alternate" type="application/rss+xml" title="Felipe Vasconcelos — Blog" href="/rss.xml" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/space-grotesk-latin.woff2" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export function HydrateFallback(): JSX.Element {
  return <Loader className="min-h-screen" />;
}

export default function App(): JSX.Element {
  const locale = useRouteLocale();

  useEffect(() => {
    document.documentElement.dataset.hydrated = 'true';
  }, []);

  return (
    <I18nProvider locale={locale}>
      <AppErrorBoundary>
        <SkipLink />
        <ScrollToTop />
        <HeaderControls />
        <Outlet />
      </AppErrorBoundary>
    </I18nProvider>
  );
}

function reloadPage(): void {
  window.location.reload();
}

function RouteErrorFallback({ messages }: { messages: ReturnType<typeof getMessages> }): JSX.Element {
  return (
    <PageShell>
      <h1 className="text-3xl font-bold tracking-tight">{messages.errors.title}</h1>
      <p className="text-text-muted mt-4">{messages.errors.description}</p>
      <Button onClick={reloadPage} className="mt-8">
        {messages.errors.retry}
      </Button>
    </PageShell>
  );
}

export function ErrorBoundary(): JSX.Element {
  const error = useRouteError();
  const locale = useRouteLocale();
  const messages = getMessages(locale);
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  useEffect(() => {
    if (!notFound && error instanceof Error) {
      captureException(error);
    }
  }, [error, notFound]);

  return (
    <I18nProvider locale={locale}>
      <SkipLink />
      <ScrollToTop />
      <HeaderControls />
      {notFound ? <NotFoundPage /> : <RouteErrorFallback messages={messages} />}
      <meta name="robots" content="noindex" />
    </I18nProvider>
  );
}
