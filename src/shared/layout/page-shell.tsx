import { type JSX, type ReactNode, type Ref } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';
import { usePageMeta, type PageMeta } from '@/shared/hooks/use-page-meta';
import { cn } from '@/shared/utils/cn';

type PageShellProps = {
  children: ReactNode;
  meta: PageMeta;
  /** Attaches the reveal observer or other route-level behavior to the main landmark. */
  mainRef?: Ref<HTMLElement>;
  /** Full-bleed layout for the landing page; defaults to the constrained column. */
  wide?: boolean;
  className?: string;
};

/**
 * Shared content frame: owns route metadata, the main landmark and the footer.
 * Pages only provide their content.
 */
export function PageShell({ children, meta, mainRef, wide = false, className }: PageShellProps): JSX.Element {
  usePageMeta(meta);
  const { messages } = useLocale();
  const year = new Date().getFullYear();

  return (
    <>
      <main ref={mainRef} id="main" tabIndex={-1} className={cn('w-full focus:outline-none', wide ? 'overflow-x-hidden' : 'mx-auto max-w-3xl px-6 pt-24 pb-16', className)}>
        {children}
      </main>
      <footer className="border-border text-text-muted border-t py-6 text-center text-xs">{messages.contact.copyright.replace('{year}', String(year))}</footer>
    </>
  );
}
