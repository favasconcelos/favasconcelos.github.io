import { useEffect, type JSX } from 'react';
import { Link, useLocation } from 'react-router';

import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';
import { trackNotFound } from '@/shared/lib/telemetry';

/** Fallback page for unknown routes. */
export function NotFoundPage(): JSX.Element {
  const { messages } = useLocale();
  const { pathname } = useLocation();
  const { blog } = messages;

  useEffect(() => {
    trackNotFound(pathname);
  }, [pathname]);

  return (
    <PageShell meta={{ title: `${blog.notFoundTitle} — Felipe Vasconcelos`, description: blog.notFoundText, path: '/404', noindex: true }}>
      <h1 className="font-display text-4xl font-normal tracking-[-0.01em]">{blog.notFoundTitle}</h1>
      <p className="text-text-muted mt-4">{blog.notFoundText}</p>
      <Link to="/" className="text-accent decoration-accent/40 hover:decoration-accent mt-8 inline-block text-sm underline underline-offset-4">
        {blog.backHome}
      </Link>
    </PageShell>
  );
}
