import type { JSX } from 'react';

import { useLocale } from '@/shared/hooks/use-locale';

const SESSION_LINES = [
  { prompt: true, text: 'git fetch --all' },
  { prompt: false, text: 'remote: counting objects…' },
  { prompt: false, text: 'remote: compressing objects…' },
  { prompt: true, text: 'ls posts/' },
] as const;

/**
 * Route-level placeholder for the blog routes: a decorative shell session in
 * the same content column, with the translated status text kept screen-reader only.
 */
export function BlogIndexLoading(): JSX.Element {
  const { messages } = useLocale();

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-6 pt-24 pb-16">
      <div role="status">
        <span className="sr-only">{messages.blog.loadingPosts}</span>
        <div aria-hidden="true" className="loader-shell rounded-panel border-border bg-surface relative min-h-64 overflow-hidden border font-mono text-sm">
          <div className="loader-scan pointer-events-none absolute inset-0" />
          <div className="border-border relative flex items-center justify-between border-b px-4 py-2.5">
            <span className="text-text-muted">~/blog</span>
            <span className="loader-dot bg-vermillion size-1.5 rounded-full" />
          </div>
          <div className="relative space-y-1.5 px-4 py-4">
            {SESSION_LINES.map((line, index) => (
              <p key={line.text} className="loader-line leading-relaxed" style={{ animationDelay: `${220 + index * 120}ms` }}>
                {line.prompt ? (
                  <>
                    <span className="text-accent">$</span> <span className="text-text">{line.text}</span>
                  </>
                ) : (
                  <span className="text-text-muted">{line.text}</span>
                )}
              </p>
            ))}
            <p className="loader-line leading-relaxed" style={{ animationDelay: `${220 + SESSION_LINES.length * 120}ms` }}>
              <span className="text-accent">$</span> <span className="loader-caret ml-1" />
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
