import type { JSX } from 'react';

import { Section } from '@/modules/home/components/section';
import { FrevoRule } from '@/shared/components/frevo-rule';
import { useLocale } from '@/shared/hooks/use-locale';

/** About section: the short professional bio, framed like a cordel folheto. */
export function About(): JSX.Element {
  const { messages } = useLocale();
  const { about } = messages;

  return (
    <Section title={about.title} containIntrinsicSize="0 500px">
      <div className="border-border bg-surface/60 rounded-panel relative mt-8 overflow-hidden border p-6 sm:p-8">
        <FrevoRule className="absolute inset-x-0 top-0 h-0.5" />
        <div className="mb-5 flex items-center gap-3">
          <span className="border-accent/40 text-accent rounded-panel -rotate-2 border px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.22em] uppercase">Recife · PE</span>
          <span aria-hidden="true" className="bg-border h-px flex-1" />
        </div>
        <div className="space-y-4">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="reveal text-text-muted text-base leading-relaxed sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
