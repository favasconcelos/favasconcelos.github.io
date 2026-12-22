import { useNavigate } from '@tanstack/react-router';
import { useId, useRef, useState, type JSX, type KeyboardEvent } from 'react';

import { resolveMissingRoute } from '@/modules/not-found/lib/missing-route';
import { useLocale } from '@/shared/hooks/use-locale';
import { cn } from '@/shared/utils/cn';

type LogKind = 'error' | 'plain' | 'hint' | 'command';

type LogEntry = {
  id: number;
  kind: LogKind;
  text: string;
};

type RouteTraceProps = {
  pathname: string;
};

const MAX_LOG_ENTRIES = 6;

/** Compact route-trace disclosure with a working home/blog/help prompt. */
export function RouteTrace({ pathname }: RouteTraceProps): JSX.Element {
  const { locale, messages } = useLocale();
  const { trace } = messages.notFound;
  const navigate = useNavigate();
  const hintId = useId();
  const nextId = useRef(1);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const [entries, setEntries] = useState<LogEntry[]>(() => [{ id: 0, kind: 'error', text: trace.error }]);
  const [query, setQuery] = useState('');
  const route = resolveMissingRoute(pathname, locale);
  const hint = trace.hint.replace('{branch}', route.branch);

  function pushEntries(items: Array<Omit<LogEntry, 'id'>>): void {
    const created = items.map((item) => ({ ...item, id: nextId.current++ }));
    setEntries((current) => [...current, ...created].slice(-MAX_LOG_ENTRIES));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'Escape') {
      setQuery('');
      return;
    }

    if (event.key === 'ArrowUp') {
      if (history.current.length === 0) return;
      event.preventDefault();
      const nextIndex = Math.max(0, historyIndex.current - 1);
      historyIndex.current = nextIndex;
      setQuery(history.current[nextIndex] ?? '');
      return;
    }

    if (event.key === 'ArrowDown') {
      if (history.current.length === 0) return;
      event.preventDefault();
      const nextIndex = Math.min(history.current.length, historyIndex.current + 1);
      historyIndex.current = nextIndex;
      setQuery(history.current[nextIndex] ?? '');
      return;
    }

    if (event.key !== 'Enter') return;
    event.preventDefault();

    const raw = query.trim();
    if (!raw) return;

    history.current.push(raw);
    historyIndex.current = history.current.length;
    const command = raw.toLowerCase();

    if (command === 'home') {
      navigate({ to: '/$locale', params: { locale } });
      return;
    }

    if (command === 'blog') {
      navigate({ to: '/$locale/blog', params: { locale } });
      return;
    }

    if (command === 'help') {
      pushEntries([
        { kind: 'command', text: raw },
        { kind: 'plain', text: trace.helpHome },
        { kind: 'plain', text: trace.helpBlog },
        { kind: 'plain', text: trace.helpHelp },
      ]);
    } else {
      pushEntries([
        { kind: 'command', text: raw },
        { kind: 'error', text: trace.unknown.replace('{cmd}', raw) },
      ]);
    }

    setQuery('');
  }

  return (
    <details className="group border-border bg-surface focus-within:border-accent rounded-panel mt-6 w-full max-w-[34rem] border text-left font-mono text-[0.8125rem] transition-colors duration-200">
      <summary className="flex cursor-pointer list-none flex-col items-start gap-2 px-4 py-3 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4 [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 flex-col text-left">
          <span className="leading-relaxed break-all">
            <span className="text-accent">$</span> open <span className="text-text">{route.matched}</span>
            <span className="text-code-number decoration-vermillion underline decoration-wavy underline-offset-4">{route.missed}</span>
          </span>
          <span className="text-text-muted text-xs leading-relaxed break-all">{hint}</span>
        </span>
        <span className="text-text-muted flex shrink-0 items-center gap-1 text-[0.68rem] tracking-[0.12em] uppercase">
          {trace.routeTrace}
          <svg
            className="size-3 transition-transform duration-200 group-open:rotate-180"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </span>
      </summary>

      <div className="border-border border-t px-4 pt-3 pb-4 leading-relaxed">
        <div role="log" aria-label={trace.log}>
          {entries.map((entry) => (
            <p key={entry.id} className={cn('m-0 break-all', entry.kind === 'error' && 'text-code-number', entry.kind === 'hint' && 'text-text-muted')}>
              {entry.kind === 'command' ? (
                <>
                  <span className="text-accent">$</span> {entry.text}
                </>
              ) : (
                entry.text
              )}
            </p>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-2 leading-relaxed">
          <span aria-hidden="true" className="text-accent">
            $
          </span>
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={trace.placeholder}
            maxLength={48}
            autoComplete="off"
            spellCheck={false}
            aria-label={trace.command}
            aria-describedby={hintId}
            className="text-text placeholder:text-text-muted min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-[0.8125rem] focus-visible:outline-none"
          />
        </div>
        <p id={hintId} className="text-text-muted mt-1 pl-[1.05rem] text-[0.72rem]">
          {trace.promptHint}
        </p>
      </div>
    </details>
  );
}
