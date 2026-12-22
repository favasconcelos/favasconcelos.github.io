import { createRouter } from '@tanstack/react-router';

import { NotFoundPage } from '@/modules/not-found/not-found-page';
import { RouteError } from '@/shared/components/route-error';
import { createQueryClient } from '@/shared/lib/query-client';
import { initSentry } from '@/shared/lib/sentry';

import { routeTree } from './routeTree.gen';

/** Creates a router with a fresh query client; Start calls this once per request. */
export function getRouter() {
  const queryClient = createQueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: RouteError,
    defaultNotFoundComponent: NotFoundPage,
    scrollRestoration: false,
    scrollRestorationBehavior: 'instant',
  });

  if (typeof window !== 'undefined') initSentry(router);

  return router;
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
