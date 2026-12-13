import { useId, type JSX } from 'react';

import { CipherScramble } from '@/modules/blog/components/cipher-scramble';
import { cn } from '@/shared/utils/cn';

type CipherIndicator = 'sweep' | 'scan';

type CipherPanelProps = {
  /** Visually hidden status text; the only content exposed to assistive tech. */
  label: string;
  /** Glyph row count; the loaders cap this to keep the refresh cheap. */
  rows: number;
  /** Indeterminate indicator: horizontal sweep for routes, vertical scan for article bodies. */
  indicator: CipherIndicator;
  className?: string;
};

/**
 * The decoding panel shared by the blog loaders: one status landmark, a
 * non-translated terminal header, glyph noise and an indeterminate indicator.
 */
export function CipherPanel({ label, rows, indicator, className }: CipherPanelProps): JSX.Element {
  const labelId = useId();

  return (
    <div
      role="status"
      aria-labelledby={labelId}
      className={cn('cipher-panel bg-surface border-border rounded-panel relative flex flex-col overflow-hidden border p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-sm', className)}
    >
      <div aria-hidden="true" className="flex flex-1 flex-col">
        <div className="text-text-muted flex items-center gap-2">
          <span className="bg-accent size-1.5 rounded-full" />
          <span className="text-accent tracking-widest lowercase">decrypt</span>
          <span className="text-text-muted/60 ml-auto text-[0.625rem] tracking-widest">{`0x${rows.toString(16).padStart(2, '0')}`}</span>
        </div>
        <div className="border-border/70 mt-4 border-b" />
        <CipherScramble rows={rows} className="mt-4" />
        {indicator === 'sweep' ? (
          <div className="bg-border/60 relative mt-auto h-px overflow-hidden">
            <span className="cipher-sweep via-accent absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent to-transparent" />
          </div>
        ) : (
          <div className="text-accent mt-4 flex items-center gap-2">
            <span className="bg-accent/40 h-px w-16" />
            <span className="cipher-caret bg-accent inline-block h-3 w-1.5" />
          </div>
        )}
      </div>
      {indicator === 'scan' && <span aria-hidden="true" className="cipher-scan via-accent pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent to-transparent" />}
      <span id={labelId} className="sr-only">
        {label}
      </span>
    </div>
  );
}
