import type { JSX } from 'react';

import { FrevoRule } from '@/shared/components/frevo-rule';

/** Decorative frevo-style rule between home sections. */
export function SectionDivider(): JSX.Element {
  return (
    <div className="mx-auto max-w-3xl px-6" aria-hidden="true">
      <FrevoRule className="section-divider h-px opacity-60" />
    </div>
  );
}
