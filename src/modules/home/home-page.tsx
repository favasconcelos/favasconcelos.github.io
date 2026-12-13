import type { JSX } from 'react';

import { About } from '@/modules/home/components/about';
import { Contact } from '@/modules/home/components/contact';
import { Experience } from '@/modules/home/components/experience';
import { Hero } from '@/modules/home/components/hero';
import { SectionDivider } from '@/modules/home/components/section-divider';
import { Skills } from '@/modules/home/components/skills';
import { useScrollReveal } from '@/modules/home/hooks/use-scroll-reveal';
import { useLocale } from '@/shared/hooks/use-locale';
import { PageShell } from '@/shared/layout/page-shell';

/** Landing page composed from the home sections. */
export function HomePage(): JSX.Element {
  const containerRef = useScrollReveal();
  const { messages } = useLocale();

  return (
    <PageShell meta={{ title: messages.meta.ogTitle, description: messages.meta.description, path: '/' }} mainRef={containerRef} wide>
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Skills />
      <Contact />
    </PageShell>
  );
}
