import type { JSX } from 'react';

import { Section } from '@/modules/home/components/section';
import { useLocale } from '@/shared/hooks/use-locale';
import { cn } from '@/shared/utils/cn';

const ROLE_DOTS = ['bg-culture-yellow', 'bg-culture-blue', 'bg-culture-red'] as const;

/** Experience section: roles on a maracatu-coloured timeline. */
export function Experience(): JSX.Element {
  const { messages } = useLocale();
  const { experience } = messages;

  return (
    <Section title={experience.title} containIntrinsicSize="0 800px">
      <div className="mt-8 space-y-10">
        {experience.roles.map((role, i) => (
          <article key={role.company} className="reveal grid grid-cols-[0.75rem_1fr] gap-x-4 sm:gap-x-5">
            <div aria-hidden="true" className="flex flex-col items-center pt-2">
              <span className={cn('size-2 rounded-full', ROLE_DOTS[i % ROLE_DOTS.length])} />
              {i < experience.roles.length - 1 && <span className="bg-border mt-2 w-px flex-1" />}
            </div>

            <div>
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-text text-lg font-semibold tracking-tight">{role.company}</h3>
                <span className="border-border text-text-muted rounded-control w-fit border px-2.5 py-0.5 font-mono text-[0.65rem] tracking-wide whitespace-nowrap">{role.period}</span>
              </div>
              <p className="text-text-muted mt-1 text-sm">
                {role.title} · {role.location}
              </p>

              {role.sections ? (
                <div className="mt-5 space-y-5">
                  {role.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex}>
                      <h4 className="text-accent mb-2 text-xs font-semibold tracking-wider uppercase">{section.heading}</h4>
                      <ul className="space-y-1.5">
                        {section.items.map((item, itemIndex) => (
                          <HighlightItem key={itemIndex} text={item} />
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-3 space-y-1.5">
                  {role.highlights?.map((h, highlightIndex) => (
                    <HighlightItem key={highlightIndex} text={h} />
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function HighlightItem({ text }: { text: string }) {
  return (
    <li className="text-text-muted before:bg-accent/40 relative pl-4 text-sm leading-relaxed before:absolute before:top-2.25 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:content-['']">
      {text}
    </li>
  );
}
