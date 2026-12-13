import type { JSX } from 'react';

import { Section } from '@/modules/home/components/section';
import { FrevoRule } from '@/shared/components/frevo-rule';
import { Icon } from '@/shared/components/icon';
import { IconType } from '@/shared/components/icons/icon-type';
import { useLocale } from '@/shared/hooks/use-locale';

const LINK_CONFIG = [
  { href: 'https://www.linkedin.com/in/felipevasconcelos', type: IconType.LINKEDIN, key: 'linkedIn' as const, external: true },
  { href: 'https://github.com/favasconcelos', type: IconType.GITHUB, key: 'gitHub' as const, external: true },
  { href: 'mailto:f@avasconcelos.com', type: IconType.EMAIL, key: 'email' as const, external: false },
  { href: 'https://drive.google.com/file/d/1u4MOtXESS_GmHKQyBbY5wTmtfn_D4Moh/view?usp=sharing', type: IconType.RESUME, key: 'resume' as const, external: true },
];

/** Contact section: email link and social profiles on a closing banner. */
export function Contact(): JSX.Element {
  const { messages } = useLocale();
  const { contact } = messages;

  return (
    <div className="border-border border-t">
      <Section title={contact.title} className="py-16 sm:py-20">
        <div className="reveal border-border bg-surface/70 rounded-panel relative mt-6 overflow-hidden border p-6 sm:p-10">
          <FrevoRule className="absolute inset-x-0 top-0 h-0.5" />
          <a
            href="mailto:f@avasconcelos.com"
            className="text-text hover:text-accent group inline-flex items-center gap-2 text-xl font-semibold tracking-tight transition-colors duration-200 sm:gap-3 sm:text-2xl md:text-3xl"
          >
            f@avasconcelos.com
            <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none">
              →
            </span>
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            {LINK_CONFIG.map((link) => {
              const label = contact.links[link.key];
              return (
                <a
                  key={link.key}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-text-muted bg-surface border-border hover:border-accent hover:text-accent rounded-control inline-flex items-center gap-2 border px-3 py-1.5 text-sm transition-colors duration-200"
                >
                  <Icon type={link.type} size={18} />
                  <span>{label}</span>
                  {link.external ? <span className="sr-only"> {contact.externalHint}</span> : null}
                </a>
              );
            })}
          </div>
        </div>
      </Section>
    </div>
  );
}
