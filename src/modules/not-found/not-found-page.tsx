import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useState, type JSX } from 'react';

import { getPosts } from '@/modules/blog/lib/posts';
import { DetourReadingList } from '@/modules/not-found/components/detour-reading-list';
import { NotFoundArt } from '@/modules/not-found/components/not-found-art';
import { RouteTrace } from '@/modules/not-found/components/route-trace';
import { pickDetourPosts } from '@/modules/not-found/lib/pick-detour-posts';
import { buttonVariants } from '@/shared/components/button-variants';
import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';
import { trackNotFound } from '@/shared/lib/telemetry';

/** Fallback page for unknown routes: frevo hero, route trace and a shelf of real posts. */
export function NotFoundPage(): JSX.Element {
  const { locale, messages } = useLocale();
  const { pathname } = useLocation();
  const { blog, notFound } = messages;
  const [mounted, setMounted] = useState(false);
  const detourPosts = pickDetourPosts(getPosts());

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    trackNotFound(pathname);
  }, [pathname]);

  return (
    <PageShell className="max-w-5xl">
      <div className="frevo-scene mx-auto flex max-w-xl flex-col items-center pt-4 text-center sm:pt-10">
        <NotFoundArt />
        <h1 className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-5xl">{blog.notFoundTitle}</h1>
        <p className="text-text-muted mt-4 max-w-md text-base leading-relaxed text-pretty sm:text-lg">{blog.notFoundText}</p>
        {mounted ? <RouteTrace key={locale} pathname={pathname} /> : null}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
          <Link to="/$locale" params={{ locale }} className={buttonVariants({ variant: 'primary', className: 'frevo-trigger' })}>
            {blog.backHome}
          </Link>
          <Link
            to="/$locale/blog"
            params={{ locale }}
            className="text-accent decoration-accent/40 hover:decoration-accent inline-flex min-h-11 items-center text-sm underline underline-offset-4 transition-colors duration-200"
          >
            {notFound.readBlog}
          </Link>
        </div>
      </div>

      {detourPosts.length > 0 ? <DetourReadingList entries={detourPosts} /> : null}
    </PageShell>
  );
}
