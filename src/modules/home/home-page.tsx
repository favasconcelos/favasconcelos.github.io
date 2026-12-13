import { About } from '@/modules/home/components/about';
import { Contact } from '@/modules/home/components/contact';
import { Experience } from '@/modules/home/components/experience';
import { Hero } from '@/modules/home/components/hero';
import { SectionDivider } from '@/modules/home/components/section-divider';
import { Skills } from '@/modules/home/components/skills';
import { useScrollReveal } from '@/modules/home/hooks/use-scroll-reveal';

export function HomePage() {
  const containerRef = useScrollReveal();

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
