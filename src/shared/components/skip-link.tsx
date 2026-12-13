import type { JSX } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';

/** First focusable element on every page; jumps keyboard users to the main landmark. */
export function SkipLink(): JSX.Element {
  const { messages } = useLocale();

  return (
    <a
      href="#main"
      className="focus:bg-accent focus:text-bg focus:ring-accent/50 focus:rounded-panel sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:font-medium focus:ring-2 focus:outline-none"
    >
      {messages.skipToContent}
    </a>
  );
}
