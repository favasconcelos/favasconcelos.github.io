import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, type JSX } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';
import { publicSegmentFromLocale } from '@/shared/i18n/locale-routes';
import { PageShell } from '@/shared/layout/page-shell';
import { trackNotFound } from '@/shared/lib/telemetry';

/** Fallback page for unknown routes. */
export function NotFoundPage(): JSX.Element {
  const { locale, messages } = useLocale();
  const { pathname } = useLocation();
  const { blog } = messages;

  useEffect(() => {
    trackNotFound(pathname);
  }, [pathname]);

  return (
    <PageShell>
      <h1 className="text-3xl font-bold tracking-tight">{blog.notFoundTitle}</h1>
      <p className="text-text-muted mt-4">{blog.notFoundText}</p>
      <Link
        to="/$locale"
        params={{ locale: publicSegmentFromLocale(locale) }}
        className="text-accent decoration-accent/40 hover:decoration-accent mt-8 inline-block text-sm underline underline-offset-4"
      >
        {blog.backHome}
      </Link>
    </PageShell>
  );
}
