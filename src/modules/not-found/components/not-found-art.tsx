import type { JSX } from 'react';

/** Decorative frevo umbrella replacing the middle zero of the 404 numerals. */
export function NotFoundArt(): JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="frevo-art group relative mb-7 inline-flex items-center justify-center text-[clamp(4.75rem,25vw,8rem)] leading-none font-bold tracking-[-0.06em] sm:text-[clamp(6rem,18vw,10rem)]"
    >
      <span className="bg-accent absolute top-[6%] left-[-7%] h-3 w-1.5 rotate-[26deg] rounded-[1px] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
      <span className="bg-vermillion absolute top-[20%] left-[-2%] h-2 w-1 rotate-[55deg] rounded-[1px] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-0.5" />
      <span className="bg-vermillion absolute top-[4%] right-[-8%] h-3 w-1.5 rotate-[-38deg] rounded-[1px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      <span className="bg-accent absolute top-[18%] right-[-2%] h-2 w-1 rotate-[-58deg] rounded-[1px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
      <span className="inline-block rotate-[-4deg]">4</span>
      <svg viewBox="0 0 120 132" focusable="false" className="frevo-icon -mx-[0.03em] h-[1.02em] w-[0.88em] overflow-visible">
        <path className="fill-accent" d="M60 30 C30 30 8 54 8 92 Q16.6 78 25.2 92 Z" />
        <path className="fill-surface" d="M60 30 L25.2 92 Q33.8 78 42.4 92 Z" />
        <path className="fill-vermillion" d="M60 30 L42.4 92 Q51.2 78 60 92 Z" />
        <path className="fill-vermillion" d="M60 30 L60 92 Q68.8 78 77.6 92 Z" />
        <path className="fill-surface" d="M60 30 L77.6 92 Q86.2 78 94.8 92 Z" />
        <path className="fill-accent" d="M60 30 L94.8 92 Q103.4 78 112 92 C112 54 90 30 60 30 Z" />
        <path className="stroke-text opacity-20" fill="none" strokeWidth={1.4} strokeLinecap="round" d="M60 30 L25.2 92 M60 30 L42.4 92 M60 30 L60 92 M60 30 L77.6 92 M60 30 L94.8 92" />
        <path
          className="stroke-text"
          fill="none"
          strokeWidth={3}
          strokeLinejoin="round"
          d="M8 92 C8 54 30 30 60 30 C90 30 112 54 112 92 Q103.4 78 94.8 92 Q86.2 78 77.6 92 Q68.8 78 60 92 Q51.2 78 42.4 92 Q33.8 78 25.2 92 Q16.6 78 8 92 Z"
        />
        <path className="stroke-text" fill="none" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" d="M60 92 V110 Q60 124 71 124 Q82 124 82 113" />
      </svg>
      <span className="inline-block rotate-[4deg]">4</span>
    </div>
  );
}
