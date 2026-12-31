import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '../components/Button.tsx';
import { Photo } from '../components/Photo.tsx';
import { heroNarrow, heroWide } from '../lib/coastlines.ts';

/** White land meeting the photo, with pale depth bands like the shallows on a nautical chart. */
function Coast({ d, scale, className }: { d: string; scale: number; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1000 1000" preserveAspectRatio="none" className={`absolute inset-0 size-full ${className}`}>
      {[[190, 0.13], [116, 0.18], [54, 0.34]].map(([width, opacity], i) => (
        <path key={width} d={d} className="shallow" strokeWidth={width! * scale} strokeOpacity={opacity} style={{ animationDelay: `${0.35 - i * 0.12}s` }} />
      ))}
      <path d={d} fill="#fff" />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section id="home" ref={ref} className="relative isolate overflow-hidden md:h-[min(100svh,58rem)] md:min-h-[42rem]">
      <div className="relative h-[58svh] max-h-[34rem] min-h-[24rem] overflow-hidden md:absolute md:inset-0 md:h-auto md:max-h-none">
        <m.div style={{ y }} className="absolute inset-x-0 -top-[4%] bottom-0">
          <Photo photo="hero" priority sizes="100vw" className="object-[70%_50%] md:object-center" />
        </m.div>
        <Coast d={heroWide} scale={1} className="max-md:hidden" />
        <Coast d={heroNarrow} scale={0.55} className="md:hidden" />
      </div>
      {/* Hides the sub-pixel sliver of photo along the bottom edge. */}
      <div aria-hidden className="relative -mt-1 h-2 bg-white md:absolute md:inset-x-0 md:bottom-0 md:h-1" />

      <div className="shell relative flex h-full flex-col justify-center pb-10 max-md:-mt-6 md:pt-24 md:pb-20">
        <div className="rise max-w-[34rem] md:w-[46%]">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-sky py-1.5 pr-4 pl-2.5 text-sm font-medium text-deep">
            <ShieldCheck aria-hidden size={18} className="text-brand" /> Your Trusted Travel Partner
          </p>
          <h1 className="[text-wrap:wrap] text-[clamp(2.4rem,11.2vw,4rem)] md:text-[clamp(3rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.025em]">Your Journey Begins With ORVIA</h1>
          <p className="mt-5 max-w-[26rem] font-display text-[1.4rem] leading-snug font-semibold text-brand-dark md:text-[1.55rem]">
            Discover Extraordinary Destinations. Experience Unforgettable Journeys.
          </p>
          <p className="mt-4 max-w-[27rem] leading-relaxed text-muted">
            From breathtaking destinations to thoughtfully planned holidays, ORVIA Holidays brings you closer to the experiences
            you&rsquo;ve always dreamed of. Let us turn your travel aspirations into unforgettable memories.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="#destinations" arrow className="max-sm:w-full">Explore Destinations</Button>
            <Button href="#contact" variant="outline" className="max-sm:w-full">Plan Your Trip</Button>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full px-3 py-2 text-sm font-medium text-deep md:flex">
        <span aria-hidden className="block h-8 w-0.5 overflow-hidden rounded-full bg-shoal">
          <span className="block size-full animate-[scroll-cue_2.4s_var(--ease-tide)_infinite] bg-brand" />
        </span>
        Scroll to explore
      </a>
    </section>
  );
}
