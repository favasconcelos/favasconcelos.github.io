import type { JSX } from 'react';

import { About } from '@/modules/home/components/about';
import { Contact } from '@/modules/home/components/contact';
import { Experience } from '@/modules/home/components/experience';
import { Hero } from '@/modules/home/components/hero';
import { SectionDivider } from '@/modules/home/components/section-divider';
import { Skills } from '@/modules/home/components/skills';
import { useScrollReveal } from '@/modules/home/hooks/use-scroll-reveal';
import { useLocale } from '@/shared/hooks/use-locale';
import { usePageMeta } from '@/shared/hooks/use-page-meta';

/** Landing page composed from the home sections. */
export function HomePage(): JSX.Element {
  const containerRef = useScrollReveal();
  const { messages } = useLocale();

  usePageMeta({ title: messages.meta.ogTitle, description: messages.meta.description, path: '/' });

  return (
    <main ref={containerRef} className="w-full overflow-x-hidden focus:outline-none" id="main" tabIndex={-1}>
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Skills />
      <Contact />
    </main>
  );
}
