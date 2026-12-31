import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef, type CSSProperties } from 'react';
import { Heading } from '../components/Heading.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { steps } from '../content/site.ts';

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  return (
    <section id="how" ref={ref} className="sheet isolate z-10 overflow-clip bg-abyss py-24 text-white md:py-36">
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[12%] -z-10"><Photo photo="boat" decorative sizes="(min-width: 48rem) 110vw, 220vh" /></m.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-abyss/92 via-abyss/70 to-abyss/90" />
      <div className="shell">
        <Reveal><p className="caps text-glow">How it works</p></Reveal>
        <Heading onDark accent="Made Simple" className="heading-xl mt-4">Your Journey,</Heading>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((s, i) => (
            // Each step sits a little lower than the last on wide screens, like a path down to the water.
            <li key={s.title} style={{ '--drop': `${i * 2.25}rem` } as CSSProperties} className="lg:pt-(--drop)">
              <Reveal delay={i * 0.12} className="h-full">
                <div className="h-full rounded-[2rem] bg-white/10 p-7 ring-1 ring-white/20 backdrop-blur-xl transition-colors duration-500 hover:bg-brand/70">
                  <span className="font-display text-6xl leading-none text-glow">{i + 1}</span>
                  <h3 className="mt-8 text-[1.4rem] leading-snug text-white">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/85">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
