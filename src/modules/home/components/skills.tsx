import type { JSX } from 'react';

import { Section } from '@/modules/home/components/section';
import { useLocale } from '@/shared/hooks/use-locale';

/** Skills section: grouped skill labels. */
export function Skills(): JSX.Element {
  const { messages } = useLocale();
  const { skills } = messages;

  return (
    <Section title={skills.title} containIntrinsicSize="0 400px">
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {skills.groups.map((group, groupIndex) => (
          <div key={groupIndex} className="reveal">
            <h3 className="text-text mb-2 text-sm font-medium">{group.label}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-text-muted bg-surface border-border hover:border-accent hover:text-accent rounded-control border px-2.5 py-1 text-xs font-medium transition-colors duration-200"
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
