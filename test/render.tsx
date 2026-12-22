import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet, RouterProvider, createMemoryHistory, createRootRoute, createRoute, createRouter, useRouterState } from '@tanstack/react-router';
import { render, type RenderResult } from '@testing-library/react';
import type { JSX, ReactElement } from 'react';

import { I18nProvider } from '@/shared/i18n/context';
import { localeFromPathname } from '@/shared/i18n/locale-routes';
import type { Locale } from '@/shared/i18n/types';

/** Creates an isolated query client with retries and focus refetching disabled. */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        refetchOnWindowFocus: false,
      },
    },
  });
}

type RenderWithProvidersOptions = {
  route?: string;
  locale?: Locale;
};

type RenderWithProvidersResult = RenderResult & {
  queryClient: QueryClient;
};

function createTestRouteTree(ui: ReactElement, queryClient: QueryClient, localeOverride?: Locale) {
  const Ui = () => ui;
  const Layout = () => <Outlet />;
  const rootRoute = createRootRoute({
    component: function TestRoot(): JSX.Element {
      const locale = useRouterState({
        select: (state) => localeOverride ?? localeFromPathname(state.location.pathname) ?? 'en',
      });

      return (
        <QueryClientProvider client={queryClient}>
          <I18nProvider locale={locale}>
            <Outlet />
          </I18nProvider>
        </QueryClientProvider>
      );
    },
  });

  const localeRoute = createRoute({ getParentRoute: () => rootRoute, path: '$locale', component: Layout });
  const localeTree = localeRoute.addChildren([
    createRoute({ getParentRoute: () => localeRoute, path: '/', component: Ui }),
    createRoute({ getParentRoute: () => localeRoute, path: 'blog/', component: Ui }),
    createRoute({ getParentRoute: () => localeRoute, path: 'blog/$slug', component: Ui }),
  ]);

  return rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/', component: Ui }),
    createRoute({ getParentRoute: () => rootRoute, path: '$', component: Ui }),
    createRoute({ getParentRoute: () => rootRoute, path: '404', component: Ui }),
    createRoute({ getParentRoute: () => rootRoute, path: 'blog/', component: Ui }),
    createRoute({ getParentRoute: () => rootRoute, path: 'blog/$slug', component: Ui }),
    localeTree,
  ]);
}

/** Renders a component inside the app's query, i18n and router providers. */
export function renderWithProviders(ui: ReactElement, { route = '/en', locale }: RenderWithProvidersOptions = {}): RenderWithProvidersResult {
  const queryClient = createTestQueryClient();
  const routeTree = createTestRouteTree(ui, queryClient, locale);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [route] }),
    scrollRestoration: false,
    scrollRestorationBehavior: 'instant',
  });
  const result = render(<RouterProvider router={router} />);

  return { ...result, queryClient };
}
