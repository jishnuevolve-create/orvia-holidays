import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Button } from '../components/Button.tsx';
import { Heading } from '../components/Heading.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  return (
    <section id="begin" ref={ref} className="sheet isolate z-10 flex min-h-svh items-center overflow-clip bg-brand">
      <m.div style={{ scale }} className="absolute inset-0 -z-10 origin-[55%_40%] max-md:bottom-[38%]"><Photo photo="freedom" decorative sizes="(min-width: 48rem) 130vw, 170vh" className="object-[56%_50%]" /></m.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand via-brand via-45% to-transparent md:bg-linear-to-r md:from-brand/95 md:via-brand/65 md:via-35% md:to-transparent md:to-65%" />
      <div className="shell py-28 max-md:self-end">
        <Reveal><p className="caps text-white">Ready for your next story?</p></Reveal>
        <Heading onDark className="mt-5 max-w-[42rem] text-[clamp(2.4rem,5.6vw,5rem)] leading-[1.05]">{'The World Is Waiting.\nLet’s Explore It Together.'}</Heading>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-white">Your next unforgettable experience is just one conversation away.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#contact" variant="light" arrow className="max-sm:w-full">Start Planning Your Trip</Button>
            <Button href="#destinations" variant="glass" className="max-sm:w-full">See Destinations</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
