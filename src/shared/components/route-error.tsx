import { captureException } from '@sentry/react';
import { useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { useEffect, type JSX } from 'react';

import { Button } from '@/shared/components/button';
import { SkipLink } from '@/shared/components/skip-link';
import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';

/** Route-level error fallback that keeps the translated shell and retries the failed match. */
export function RouteError({ error }: ErrorComponentProps): JSX.Element {
  const router = useRouter();
  const { messages } = useLocale();

  useEffect(() => {
    console.error('Route render error', error);
    captureException(error, { extra: { source: 'route-error' } });
  }, [error]);

  return (
    <>
      <SkipLink />
      <PageShell>
        <h1 className="text-3xl font-bold tracking-tight">{messages.errors.title}</h1>
        <p className="text-text-muted mt-4">{messages.errors.description}</p>
        <Button onClick={() => router.invalidate()} className="mt-8">
          {messages.errors.retry}
        </Button>
      </PageShell>
    </>
  );
}
