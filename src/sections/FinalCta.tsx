import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Button } from '../components/Button.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { shore } from '../lib/coastlines.ts';

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <section id="begin" ref={ref} className="relative isolate overflow-hidden bg-deep">
      <m.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0 -z-10"><Photo photo="lagoon" decorative sizes="100vw" className="object-[50%_88%]" /></m.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-abyss/85 via-deep/55 to-brand/10" />
      <div className="shell pt-28 pb-44 md:pt-40 md:pb-60">
        <Reveal className="max-w-[44rem]">
          <h2 className="text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.98] tracking-[-0.02em] text-white">The World Is Waiting. Let&rsquo;s Explore It Together.</h2>
          <p className="mt-6 text-lg text-white md:text-xl">Your next unforgettable experience is just one conversation away.</p>
          <Button href="#contact" variant="light" arrow className="mt-9">Start Planning Your Trip</Button>
        </Reveal>
      </div>
      <svg aria-hidden viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-28 w-full md:h-40">
        <path d={shore} fill="none" stroke="#e8f4fa" strokeOpacity="0.16" strokeWidth="60" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <path d={shore} fill="none" stroke="#e8f4fa" strokeOpacity="0.22" strokeWidth="26" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <path d={shore} fill="#0d3b55" />
      </svg>
    </section>
  );
}
