import { type JSX, type ReactNode } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';

/** Constrained content column and footer shared by non-home routes. */
export function PageShell({ children }: { children: ReactNode }): JSX.Element {
  const { messages } = useLocale();
  const year = new Date().getFullYear();

  return (
    <>
      <main id="main" className="mx-auto max-w-3xl px-6 pt-24 pb-16 focus:outline-none" tabIndex={-1}>
        {children}
      </main>
      <footer className="border-border text-text-muted border-t py-6 text-center text-xs">{messages.contact.copyright.replace('{year}', String(year))}</footer>
    </>
  );
}
