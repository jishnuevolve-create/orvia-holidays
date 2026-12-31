import { useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Reveal } from '../components/Reveal.tsx';
import { steps } from '../content/site.ts';

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section id="how" className="section-y bg-mist">
      <div className="shell">
        <Reveal><h2 className="heading-xl">Your Journey, Made Simple</h2></Reveal>
        <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          {/* The route: dashed ahead, solid once travelled. */}
          <li aria-hidden role="presentation" className="absolute top-2 bottom-24 left-6 border-l-2 border-dashed border-brand/35 md:top-6 md:right-[23%] md:bottom-auto md:left-2 md:border-t-2 md:border-l-0">
            <m.span style={{ scaleY: progress }} className="absolute inset-y-0 -left-0.5 w-0.5 origin-top bg-brand md:hidden" />
            <m.span style={{ scaleX: progress }} className="absolute inset-x-0 -top-0.5 hidden h-0.5 origin-left bg-brand md:block" />
          </li>
          {steps.map((s, i) => (
            <li key={s.title} className="relative max-md:pl-18">
              <span className="grid size-12 place-items-center rounded-full bg-brand font-display text-2xl leading-none lining-nums font-bold text-white ring-8 ring-mist max-md:absolute max-md:top-0 max-md:left-0">
                {i + 1}
              </span>
              <Reveal delay={i * 0.1}>
                <h3 className="text-[1.75rem] leading-[1.08] md:mt-6">{s.title}</h3>
                <p className="mt-2.5 max-w-[19rem] leading-relaxed text-muted-strong">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
