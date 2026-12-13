import { useId, type JSX } from 'react';

import { OrbitMark } from '@/modules/blog/components/orbit-mark';
import { useLocale } from '@/shared/hooks/use-locale';

/**
 * Route-level fallback for the blog routes: a film title card with the FV
 * monogram at the centre of the orbit system. Mirrors the page column so the
 * header does not move while the route chunk loads.
 */
export function BlogIndexLoading(): JSX.Element {
  const { messages } = useLocale();
  const { blog } = messages;
  const labelId = useId();

  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-3xl px-6 pt-24 pb-16">
      <div role="status" aria-labelledby={labelId} className="loader-orbit-appear flex min-h-[60vh] items-center justify-center">
        <div aria-hidden="true" className="flex w-full max-w-[280px] flex-col items-center gap-4">
          <OrbitMark className="h-auto w-full" />
          <span className="text-text-muted text-[0.6rem] font-medium tracking-[0.42em] uppercase">Felipe Vasconcelos</span>
        </div>
        <span id={labelId} className="sr-only">
          {blog.loadingPosts}
        </span>
      </div>
    </main>
  );
}
