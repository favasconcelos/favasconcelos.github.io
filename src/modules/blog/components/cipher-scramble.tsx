import { useEffect, useRef, useState, type JSX } from 'react';

import { cn } from '@/shared/utils/cn';

const GLYPHS = '0123456789abcdefABCDEF{}[]<>/\\|+-*=~^%$#@!?&:;.,';

type CipherLine = {
  /** Glyphs shown on the first paint; deterministic so the initial render never depends on randomness. */
  text: string;
  /** Number of leading glyphs rendered in a highlight colour. */
  highlight: number;
};

type CipherScrambleProps = {
  /** Number of glyph rows; keep this small so the refresh stays cheap. */
  rows: number;
  minChars?: number;
  maxChars?: number;
  /** Refresh cadence for the glyph noise. */
  intervalMs?: number;
  className?: string;
};

function seededGlyphs(seed: number, length: number): string {
  let value = seed;
  let out = '';

  for (let index = 0; index < length; index += 1) {
    value = (value * 1664525 + 1013904223) % 4294967296;
    out += GLYPHS[value % GLYPHS.length];
  }

  return out;
}

function randomGlyphs(length: number): string {
  let out = '';

  for (let index = 0; index < length; index += 1) {
    out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }

  return out;
}

function createLines(rows: number, minChars: number, maxChars: number): CipherLine[] {
  const span = maxChars - minChars + 1;

  return Array.from({ length: rows }, (_, row) => {
    const length = minChars + ((row * 7 + 3) % span);

    return { text: seededGlyphs((row + 1) * 2654435761, length), highlight: 4 + (row % 5) };
  });
}

/**
 * Renders the decoding noise for the blog loaders. The tick updates the text
 * nodes through refs, so the interval never re-renders React and stops on
 * unmount or while the document is hidden. Reduced motion keeps the static
 * first-paint glyphs.
 */
export function CipherScramble({ rows, minChars = 40, maxChars = 64, intervalMs = 128, className }: CipherScrambleProps): JSX.Element {
  const [lines] = useState(() => createLines(rows, minChars, maxChars));
  const leadRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const bodyRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const paint = (): void => {
      lines.forEach((line, index) => {
        const lead = leadRefs.current[index];
        const body = bodyRefs.current[index];

        if (lead) lead.textContent = randomGlyphs(line.highlight);
        if (body) body.textContent = randomGlyphs(line.text.length - line.highlight);
      });
    };

    let timer: number | undefined;

    const start = (): void => {
      if (timer !== undefined) return;

      paint();
      timer = window.setInterval(paint, intervalMs);
    };

    const stop = (): void => {
      if (timer === undefined) return;

      window.clearInterval(timer);
      timer = undefined;
    };

    const syncVisibility = (): void => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', syncVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, [intervalMs, lines]);

  return (
    <div aria-hidden="true" className={cn('select-none', className)}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden leading-relaxed whitespace-pre">
          <span
            ref={(node) => {
              leadRefs.current[index] = node;
            }}
            className={index % 4 === 3 ? 'text-vermillion' : 'text-accent'}
          >
            {line.text.slice(0, line.highlight)}
          </span>
          <span
            ref={(node) => {
              bodyRefs.current[index] = node;
            }}
            className="text-text-muted"
          >
            {line.text.slice(line.highlight)}
          </span>
        </span>
      ))}
    </div>
  );
}
