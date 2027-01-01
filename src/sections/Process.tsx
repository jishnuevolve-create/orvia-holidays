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
    <section id="how" ref={ref} className="sheet isolate z-10 overflow-clip bg-brand py-24 text-white md:py-36">
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[12%] -z-10"><Photo photo="boat" decorative sizes="(min-width: 48rem) 110vw, 220vh" /></m.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-brand via-brand/40 via-40% to-transparent to-75%" />
      <div className="shell">
        <Reveal><p className="caps text-white">How it works</p></Reveal>
        <Heading onDark className="heading-xl mt-4">Your Journey, Made Simple</Heading>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((s, i) => (
            // Each step sits a little lower than the last on wide screens, like a path down to the water.
            <li key={s.title} style={{ '--drop': `${i * 2.25}rem` } as CSSProperties} className="lg:pt-(--drop)">
              <Reveal delay={i * 0.12} className="h-full">
                <div className="h-full rounded-[2rem] bg-white p-7 text-brand shadow-lift transition-[translate] duration-500 ease-tide hover:-translate-y-2">
                  <span className="font-display text-6xl leading-none">{i + 1}</span>
                  <h3 className="mt-8 text-[1.4rem] leading-snug">{s.title}</h3>
                  <p className="mt-3 leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
