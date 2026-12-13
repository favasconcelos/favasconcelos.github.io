import { useMemo, type CSSProperties, type JSX } from 'react';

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

/** Hero section with a daily-rotating photo, frevo ribbon and editorial split layout. */
export function Hero(): JSX.Element {
  const image = useMemo(() => heroImageFor(), []);
  const { messages } = useLocale();
  const { hero } = messages;

  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-center overflow-hidden px-6 pt-28 pb-24 lg:pt-24">
      {/* Warm sun glow over the paper */}
      <div aria-hidden="true" className="bg-accent/10 pointer-events-none absolute -top-24 -right-32 -z-10 size-[38rem] rounded-full blur-3xl" />
      <div aria-hidden="true" className="bg-vermillion/5 pointer-events-none absolute bottom-0 -left-40 -z-10 size-[30rem] rounded-full blur-3xl" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="hero-enter text-text-muted flex items-start gap-3 text-xs font-medium tracking-[0.22em] uppercase" style={enter(0)}>
            <span aria-hidden="true" className="mt-1 flex items-center gap-1">
              <span className="bg-culture-yellow size-1.5 rounded-full" />
              <span className="bg-culture-blue size-1.5 rounded-full" />
              <span className="bg-culture-red size-1.5 rounded-full" />
              <span className="bg-culture-green size-1.5 rounded-full" />
            </span>
            {hero.role}
          </p>

          <h1 className="hero-enter font-display mt-5 text-[clamp(3.5rem,8.4vw,7rem)] leading-[0.88] font-normal tracking-[-0.02em]" style={enter(1)}>
            <span className="block">Felipe</span> <span className="block italic">Vasconcelos</span>
          </h1>

          <p className="hero-enter text-text-muted mt-7 max-w-lg text-base leading-relaxed sm:text-lg" style={enter(2)}>
            {hero.tagline}
          </p>

          <div className="hero-enter text-text-muted mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm" style={enter(3)}>
            <span>{hero.location}</span>
            <span aria-hidden="true" className="bg-culture-red/70 h-1 w-1 rounded-full" />
            <span>{hero.origin}</span>
          </div>

          <div aria-hidden="true" className="hero-scroll mt-14 hidden items-center gap-3 lg:flex">
            <span className="bg-border relative h-12 w-px overflow-hidden">
              <span className="hero-scroll-dot bg-accent absolute inset-x-0 top-0 h-4" />
            </span>
            <span className="text-accent font-mono text-[0.625rem] tracking-[0.3em] uppercase">08°03′S 34°52′W</span>
          </div>
        </div>

        <figure className="hero-frame-enter relative mx-auto w-full max-w-md lg:max-w-none">
          {/* Offset print behind the frame, like a second folheto impression */}
          <div aria-hidden="true" className="border-accent/30 rounded-t-arch rounded-b-panel absolute inset-0 translate-x-2.5 translate-y-2.5 border" />

          <div className="rounded-t-arch rounded-b-panel border-border bg-surface shadow-panel relative overflow-hidden border">
            <div className="aspect-[4/5]">
              <picture className="block h-full w-full">
                <source srcSet={image.avifSrcset} type="image/avif" sizes="(min-width: 1024px) 45vw, 100vw" />
                <source srcSet={image.webpSrcset} type="image/webp" sizes="(min-width: 1024px) 45vw, 100vw" />
                <img src={image.webp} alt="" width="1920" height="1080" className="hero-drift h-full w-full object-cover" loading="eager" decoding="async" fetchPriority="high" />
              </picture>
            </div>
          </div>

          <figcaption className="text-text-muted mt-4 flex items-center justify-between gap-4 font-mono text-[0.625rem] tracking-[0.22em] uppercase">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="bg-culture-yellow size-1.5 rounded-full" />
              {image.name} · Recife, PE
            </span>
            <span aria-hidden="true">08°03′S 34°52′W</span>
          </figcaption>
        </figure>
      </div>

      <FrevoRibbon />
    </section>
  );
}
