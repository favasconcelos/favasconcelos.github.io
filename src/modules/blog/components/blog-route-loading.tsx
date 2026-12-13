import type { JSX } from 'react';

import { CipherPanel } from '@/modules/blog/components/cipher-panel';
import { useLocale } from '@/shared/hooks/use-locale';

type BlogRouteLoadingProps = {
  /** Translated status text for the pending route. */
  label: string;
  /** Glyph rows in the decoding panel. */
  rows?: number;
  /** Horizontal sweep for list routes, vertical scan for article routes. */
  indicator?: 'sweep' | 'scan';
};

/**
 * Suspense fallback for the lazy blog routes. It renders the same content
 * column and footer as `PageShell`, so the surrounding chrome does not jump
 * while the route chunk loads.
 */
export function BlogRouteLoading({ label, rows = 10, indicator = 'sweep' }: BlogRouteLoadingProps): JSX.Element {
  const { messages } = useLocale();
  const year = new Date().getFullYear();

  return (
    <>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-3xl px-6 pt-24 pb-16">
        <CipherPanel label={label} rows={rows} indicator={indicator} className={indicator === 'scan' ? 'min-h-[48vh]' : 'min-h-[50vh]'} />
      </main>
      <footer className="border-border text-text-muted border-t py-6 text-center text-xs">{messages.contact.copyright.replace('{year}', String(year))}</footer>
    </>
  );
}
