import type { JSX } from 'react';
import { Link } from 'react-router';

import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';

/** Fallback page for unknown routes. */
export function NotFoundPage(): JSX.Element {
  const { messages } = useLocale();
  const { blog } = messages;

  return (
    <PageShell meta={{ title: `${blog.notFoundTitle} — Felipe Vasconcelos`, description: blog.notFoundText, path: '/404', noindex: true }}>
      <h1 className="text-3xl font-bold tracking-tight">{blog.notFoundTitle}</h1>
      <p className="text-text-muted mt-4">{blog.notFoundText}</p>
      <Link to="/" className="text-accent decoration-accent/40 hover:decoration-accent mt-8 inline-block text-sm underline underline-offset-4">
        {blog.backHome}
      </Link>
    </PageShell>
  );
}
