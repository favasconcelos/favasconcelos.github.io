import { useMemo, type CSSProperties, type JSX } from 'react';

import { FrevoRule } from '@/shared/components/frevo-rule';
import { useLocale } from '@/shared/hooks/use-locale';

const HERO_IMAGES = [
  {
    name: 'Frevo',
    avif: '/frevo.avif',
    avifSrcset: '/frevo-640w.avif 640w, /frevo-960w.avif 960w, /frevo-1280w.avif 1280w, /frevo.avif 1600w',
    webp: '/frevo.webp',
    webpSrcset: '/frevo-640w.webp 640w, /frevo-1280w.webp 1280w, /frevo.webp 1600w',
  },
  {
    name: 'Maracatu',
    avif: '/maracatu.avif',
    avifSrcset: '/maracatu-640w.avif 640w, /maracatu-960w.avif 960w, /maracatu-1280w.avif 1280w, /maracatu.avif 1600w',
    webp: '/maracatu.webp',
    webpSrcset: '/maracatu-640w.webp 640w, /maracatu-1280w.webp 1280w, /maracatu.webp 1600w',
  },
] as const;

/** Frevo sombrinha strands: the rule that runs under the hero and between sections. */
const RIBBON_COLORS = ['stroke-culture-yellow', 'stroke-culture-blue', 'stroke-culture-red', 'stroke-culture-green'] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Rotates the two hero backgrounds by UTC day so repeat visits stay stable. */
function heroImageFor(now = Date.now()) {
  return HERO_IMAGES[Math.floor(now / DAY_MS) % HERO_IMAGES.length];
}

type EnterStyle = CSSProperties & { '--i': number };

/** Staggered entrance without a layout library: each element carries its index. */
function enter(index: number): EnterStyle {
  return { '--i': index };
}

/** Decorative four-strand frevo ribbon that draws itself once on load. */
function FrevoRibbon(): JSX.Element {
  return (
    <svg className="hero-ribbon pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        {RIBBON_COLORS.map((color, index) => (
          <path
            key={color}
            className={`hero-ribbon-strand ${color}`}
            style={{ '--i': index } as EnterStyle}
            pathLength={1}
            d={`M0 ${18 + index * 12} C 180 ${-2 + index * 12}, 360 ${38 + index * 12}, 540 ${18 + index * 12} S 900 ${-2 + index * 12}, 1080 ${18 + index * 12} S 1380 ${38 + index * 12}, 1440 ${18 + index * 12}`}
          />
        ))}
      </g>
    </svg>
  );
}

/** Hero: full-bleed daily photo, oversized name and the frevo ribbon. */
export function Hero(): JSX.Element {
  const image = useMemo(() => heroImageFor(), []);
  const { messages } = useLocale();
  const { hero } = messages;

  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden px-6 pt-28 pb-24">
      <picture className="absolute inset-0 -z-20 block">
        <source srcSet={image.avifSrcset} type="image/avif" sizes="100vw" />
        <source srcSet={image.webpSrcset} type="image/webp" sizes="100vw" />
        <img src={image.webp} alt="" width="1920" height="1080" className="hero-drift h-full w-full object-cover" loading="eager" decoding="async" fetchPriority="high" />
      </picture>
      <div aria-hidden="true" className="from-bg via-bg/90 to-bg/30 dark:via-bg/80 dark:to-bg/20 absolute inset-0 -z-10 bg-linear-to-r" />
      <div aria-hidden="true" className="from-bg/90 absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t to-transparent" />

      <div className="mx-auto w-full max-w-6xl">
        <p className="hero-enter text-text-muted flex items-start gap-3 text-xs font-medium tracking-[0.22em] uppercase" style={enter(0)}>
          <span aria-hidden="true" className="mt-1 flex items-center gap-1">
            <span className="bg-culture-yellow size-1.5 rounded-full" />
            <span className="bg-culture-blue size-1.5 rounded-full" />
            <span className="bg-culture-red size-1.5 rounded-full" />
            <span className="bg-culture-green size-1.5 rounded-full" />
          </span>
          {hero.role}
        </p>

        <h1 className="hero-enter mt-5 text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] font-bold tracking-[-0.05em]" style={enter(1)}>
          <span className="block">Felipe</span> <span className="block">Vasconcelos</span>
        </h1>

        <FrevoRule className="mt-7 h-0.5 w-24" />

        <p className="hero-enter text-text-muted mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={enter(2)}>
          {hero.tagline}
        </p>

        <div className="hero-enter text-text-muted mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm" style={enter(3)}>
          <span>{hero.location}</span>
          <span aria-hidden="true" className="bg-culture-red/70 h-1 w-1 rounded-full" />
          <span>{hero.origin}</span>
        </div>

        <div className="text-text-muted border-border/60 mt-12 flex flex-col gap-y-1 border-t pt-4 font-mono text-[0.625rem] tracking-[0.22em] uppercase sm:flex-row sm:items-center sm:justify-between sm:gap-x-4">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="bg-culture-yellow size-1.5 rounded-full" />
            {image.name} · Recife, PE
          </span>
          <span aria-hidden="true">08°03′S 34°52′W</span>
        </div>
      </div>

      <FrevoRibbon />
    </section>
  );
}
