import { Plane } from 'lucide-react';
import { useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Button } from '../components/Button.tsx';
import { Photo } from '../components/Photo.tsx';

const STORY = 'At ORVIA Holidays Pvt. Ltd., we believe every journey deserves to be extraordinary. We help travellers discover new destinations, experience different cultures, and create memories that last a lifetime.';

const span = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

function Word({ children, progress, at }: { children: string; progress: MotionValue<number>; at: number }) {
  const opacity = useTransform(progress, (p) => 0.35 + 0.65 * span(p, at, at + 0.05));
  return <m.span style={{ opacity }}>{children} </m.span>;
}

/**
 * The logo's plane circles a window onto the sky. Scrolling flies you through it,
 * then the ORVIA story lights up word by word.
 */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useTransform(scrollYProgress, (v) => (still ? 1 : v));

  // Ease in, so the window opens slowly and then rushes past.
  const open = useTransform(p, (v) => span(v, 0.06, 0.42) ** 2.4);
  const near = useTransform(open, (v) => 23 * (1 - v));
  const far = useTransform(open, (v) => 75 * v);
  const clipPath = useMotionTemplate`circle(calc(${near}vmin + ${far}vmax) at 50% 50%)`;
  const zoom = useTransform(p, [0, 0.45, 1], [1.35, 1.1, 1]);
  const orbit = useTransform(p, [0, 0.42], [-70, 230]);
  const ringScale = useTransform(open, [0, 1], [1, 5]);
  const ringFade = useTransform(p, [0.26, 0.4], [1, 0]);
  const titleFade = useTransform(p, [0.12, 0.27], [1, 0]);
  const left = useTransform(p, [0, 0.3], ['0vw', '-16vw']);
  const right = useTransform(p, [0, 0.3], ['0vw', '16vw']);
  const shade = useTransform(p, [0.34, 0.5], [0, 1]);
  const storyFade = useTransform(p, [0.4, 0.47], [0, 1]);
  const words = STORY.split(' ');

  return (
    <section id="about" ref={ref} className="relative z-10 h-[380vh] bg-mist motion-reduce:h-svh">
      <div className="sticky top-0 grid h-svh place-items-center overflow-clip">
        <m.div style={{ opacity: titleFade }} aria-hidden className="absolute inset-0 flex flex-col items-center justify-between py-[13svh] text-center md:justify-center md:py-0">
          <m.span style={{ x: left }} className="font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-none text-brand md:absolute md:top-[15%] md:left-[6%]">Discover</m.span>
          <m.span style={{ x: right }} className="font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-none text-brand md:absolute md:right-[6%] md:bottom-[13%]">the World</m.span>
        </m.div>

        <m.div style={{ clipPath }} className="absolute inset-0 bg-brand">
          <m.div style={{ scale: zoom }} className="absolute inset-0"><Photo photo="clouds" sizes="(min-width: 48rem) 130vw, 200vh" /></m.div>
          <m.div style={{ opacity: shade }} className="absolute inset-0 bg-brand/85" />
        </m.div>

        <m.div aria-hidden style={{ scale: ringScale, opacity: ringFade }} className="absolute size-[54vmin]">
          <m.div style={{ rotate: orbit }} className="size-full text-brand">
            <svg viewBox="0 0 100 100" className="size-full overflow-visible">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" pathLength="100" strokeDasharray="74 26" transform="rotate(94 50 50)" />
            </svg>
            <Plane className="absolute top-[2%] left-1/2 size-[15%] -translate-1/2 rotate-45 fill-current" strokeWidth={0.5} />
          </m.div>
        </m.div>

        <m.div style={{ opacity: storyFade }} className="shell relative max-w-[62rem]! text-center text-white">
          <p className="caps text-white">About ORVIA Holidays</p>
          <h2 className="sr-only">Discover the World With ORVIA</h2>
          <p className="mt-6 font-display text-[clamp(1.45rem,3.6vw,2.9rem)] leading-[1.32] text-balance">
            {words.map((word, i) => <Word key={i} progress={p} at={0.46 + (0.4 * i) / words.length}>{word}</Word>)}
          </p>
          <Button href="#why" variant="glass" arrow className="mt-10">Discover Our Story</Button>
        </m.div>
      </div>
    </section>
  );
}
