import { wrapReactRouterRouting } from '@sentry/react/react-router';
import { lazy, Suspense, type JSX } from 'react';
import { Route, Routes } from 'react-router';

import { BlogRouteLoading } from '@/modules/blog/components/blog-route-loading';
import { HomePage } from '@/modules/home/home-page';
import { AppErrorBoundary } from '@/shared/components/app-error-boundary';
import { Loader } from '@/shared/components/loader';
import { SkipLink } from '@/shared/components/skip-link';
import { useLocale } from '@/shared/hooks/use-locale';
import { HeaderControls } from '@/shared/layout/header-controls';
import { ScrollToTop } from '@/shared/layout/scroll-to-top';

const BlogIndexPage = lazy(() => import('@/modules/blog/blog-index-page').then((m) => ({ default: m.BlogIndexPage })));
const BlogPostPage = lazy(() => import('@/modules/blog/blog-post-page').then((m) => ({ default: m.BlogPostPage })));
const NotFoundPage = lazy(() => import('@/modules/not-found/not-found-page').then((m) => ({ default: m.NotFoundPage })));

const SentryRoutes = wrapReactRouterRouting(Routes);

/** Root component that wires global chrome and lazy routes. */
export function App(): JSX.Element {
  const { messages } = useLocale();

  return (
    <AppErrorBoundary>
      <SkipLink />
      <ScrollToTop />
      <HeaderControls />
      <Suspense fallback={<Loader />}>
        <SentryRoutes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/blog"
            element={
              <Suspense fallback={<BlogRouteLoading label={messages.blog.loadingPosts} />}>
                <BlogIndexPage />
              </Suspense>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <Suspense fallback={<BlogRouteLoading label={messages.blog.loadingBody} rows={13} indicator="scan" />}>
                <BlogPostPage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </SentryRoutes>
      </Suspense>
    </AppErrorBoundary>
  );
}
