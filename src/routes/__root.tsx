/// <reference types="vite/client" />
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import { HeadContent, Outlet, Scripts, createRootRouteWithContext, type AnyRouteMatch } from '@tanstack/react-router';
import type { JSX, ReactNode } from 'react';

import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { AppErrorBoundary } from '@/shared/components/app-error-boundary';
import { RouteError } from '@/shared/components/route-error';
import { SkipLink } from '@/shared/components/skip-link';
import { useActiveLocale } from '@/shared/hooks/use-active-locale';
import { I18nProvider } from '@/shared/i18n/context';
import { getMessages } from '@/shared/i18n/messages';
import { HTML_LANG } from '@/shared/i18n/types';
import { HeaderControls } from '@/shared/layout/header-controls';
import { NO_JS_REVEAL_STYLE, THEME_COLORS, THEME_INIT_SCRIPT } from '@/shared/lib/theme-boot';
import { SITE_NAME, siteWideMeta } from '@/shared/seo/page-head';

import appCss from '@/index.css?url';

type RootContext = {
  queryClient: QueryClient;
};

type HeadMeta = NonNullable<AnyRouteMatch['meta']>[number];
type HeadLink = NonNullable<AnyRouteMatch['links']>[number];

const ROOT_LINKS: HeadLink[] = [
  { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
  { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon.png' },
  { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  { rel: 'alternate', type: 'application/rss+xml', title: 'Felipe Vasconcelos — Blog', href: '/rss.xml' },
  { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous', href: '/fonts/space-grotesk-latin.woff2' },
  { rel: 'stylesheet', href: appCss },
];

export const Route = createRootRouteWithContext<RootContext>()({
  head: ({ matches }) => {
    const en = getMessages('en');
    const notFound = matches.some((match) => match.status === 'notFound' || match._notFound);
    const meta: HeadMeta[] = [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { name: 'theme-color', content: THEME_COLORS.dark },
      { title: en.meta.ogTitle },
      { name: 'description', content: en.meta.description },
      ...siteWideMeta(),
    ];

    if (notFound) {
      meta.push({ title: `${en.blog.notFoundTitle} — ${SITE_NAME}` }, { name: 'description', content: en.blog.notFoundText }, { name: 'robots', content: 'noindex' });
    }

    return { meta, links: ROOT_LINKS };
  },
  shellComponent: RootDocument,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: RouteError,
});

function RootComponent(): JSX.Element {
  return <Outlet />;
}

function RootDocument({ children }: { children: ReactNode }): JSX.Element {
  const { queryClient } = Route.useRouteContext();
  const locale = useActiveLocale();

  return (
    <html lang={HTML_LANG[locale]} suppressHydrationWarning>
      <head>
        <HeadContent />
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_JS_REVEAL_STYLE }} />
        </noscript>
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <I18nProvider locale={locale}>
            <AppErrorBoundary>
              <SkipLink />
              <HeaderControls />
              {children}
            </AppErrorBoundary>
          </I18nProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
