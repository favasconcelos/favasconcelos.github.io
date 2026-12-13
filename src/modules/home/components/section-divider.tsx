import type { JSX } from 'react';

/** Thin decorative rule between home sections. */
export function SectionDivider(): JSX.Element {
  return <div className="border-accent/20 mx-auto max-w-3xl border-t" />;
}
