import type { JSX } from 'react';

import { Section } from '@/modules/home/components/section';
import { useLocale } from '@/shared/hooks/use-locale';
import { cn } from '@/shared/utils/cn';

const GROUP_MARKS = ['bg-culture-yellow', 'bg-culture-blue', 'bg-culture-red', 'bg-culture-green'] as const;

/** Skills section: grouped skill labels in folheto-style cards. */
export function Skills(): JSX.Element {
  const { messages } = useLocale();
  const { skills } = messages;

  return (
    <Section title={skills.title} containIntrinsicSize="0 400px">
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skills.groups.map((group, groupIndex) => (
          <div key={groupIndex} className="reveal border-border bg-surface/60 rounded-panel hover:border-accent/50 border p-5 transition-colors duration-300">
            <h3 className="text-text flex items-center gap-2 text-sm font-medium">
              <span aria-hidden="true" className={cn('size-1.5 rounded-full', GROUP_MARKS[groupIndex % GROUP_MARKS.length])} />
              {group.label}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-text-muted bg-surface border-border hover:border-accent hover:text-accent rounded-control hover:bg-accent/5 border px-2.5 py-1 text-xs font-medium transition-colors duration-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
