import { useId, type JSX } from 'react';

import { cn } from '@/shared/utils/cn';

type OrbitMarkProps = {
  /** `monogram` adds the FV lettering and accent underline; `compact` is the bare mark. */
  variant?: 'monogram' | 'compact';
  className?: string;
};

/**
 * Decorative orbit system used by the blog loading surfaces: concentric rings,
 * a rotating accent arc, and a vermillion dot with a comet tail. Always
 * aria-hidden — the surrounding status element carries the accessible label.
 */
export function OrbitMark({ variant = 'monogram', className }: OrbitMarkProps): JSX.Element {
  const compact = variant === 'compact';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const glowId = `orbit-glow-${uid}`;
  const tailId = `orbit-tail-${uid}`;
  const underlineId = `orbit-underline-${uid}`;

  // Strokes are authored in viewBox units, so the compact mark needs heavier
  // weights to survive being scaled down to roughly 64px.
  const ringWidth = compact ? 4 : 1;
  const accentWidth = compact ? 7 : 2;
  const tailWidth = compact ? 7 : 2.5;
  const dotRadius = compact ? 9 : 3.2;
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" focusable="false" className={cn('block', className)}>
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.18} />
          <stop offset="55%" stopColor="var(--color-accent)" stopOpacity={0.06} />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={tailId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-vermillion)" stopOpacity={0} />
          <stop offset="100%" stopColor="var(--color-vermillion)" stopOpacity={0.85} />
        </linearGradient>
        <linearGradient id={underlineId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="65%" stopColor="var(--color-vermillion)" />
          <stop offset="100%" stopColor="var(--color-vermillion)" stopOpacity={0} />
        </linearGradient>
      </defs>

      <circle cx="120" cy="120" r="92" fill={`url(#${glowId})`} />

      <circle cx="120" cy="120" r="104" fill="none" strokeWidth={ringWidth} className="stroke-border" />

      <circle cx="120" cy="120" r="104" fill="none" strokeWidth={accentWidth} strokeLinecap="round" strokeDasharray="54 600" className="loader-orbit-ring stroke-accent" />

      <circle cx="120" cy="120" r="78" fill="none" strokeWidth={compact ? 4 : 1.5} strokeDasharray="2.5 7" className="loader-orbit-ring-reverse stroke-border" />

      {!compact && <circle cx="120" cy="120" r="54" fill="none" strokeWidth="1" className="stroke-border" opacity={0.8} />}

      <g className="loader-orbit-comet">
        <path d="M81 52.45 A78 78 0 0 1 120 42" fill="none" strokeWidth={tailWidth} strokeLinecap="round" stroke={`url(#${tailId})`} />
        <circle cx="120" cy="42" r={dotRadius} className="fill-vermillion" />
      </g>

      {compact ? (
        <circle cx="120" cy="120" r="11" className="fill-accent" opacity={0.85} />
      ) : (
        <>
          <circle cx="193.5" cy="46.5" r="2" className="fill-accent" opacity={0.6} />
          <circle cx="186.9" cy="199.7" r="1.6" className="fill-vermillion" opacity={0.5} />
          <text x="120" y="112" textAnchor="middle" dominantBaseline="central" className="fill-text text-[44px] font-semibold tracking-[-0.07em]">
            FV
          </text>
          <rect x="94" y="138" width="52" height="2" rx="1" fill={`url(#${underlineId})`} />
        </>
      )}
    </svg>
  );
}
