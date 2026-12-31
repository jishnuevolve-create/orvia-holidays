import { BedDouble, CalendarDays, Plane, Ship, Sparkles } from 'lucide-react';
import { useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { Button } from '../components/Button.tsx';
import { Heading } from '../components/Heading.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { reasons } from '../content/site.ts';

const plan = [
  { icon: Plane, day: 'Day 1', text: 'Arrive and settle in' },
  { icon: Ship, day: 'Day 2', text: 'Reef trip by boat' },
  { icon: BedDouble, day: 'Day 3', text: 'Slow day at the villa' },
  { icon: Sparkles, day: 'Day 4', text: 'Dinner on a sandbank' },
];

/** Illustration of a trip plan, not a real app or booking. */
function PlanPhone() {
  return (
    <div role="img" aria-label="Illustration of a sample Maldives trip plan on a phone" className="w-[17.5rem] rounded-[3rem] bg-brand p-2.5 shadow-[0_60px_90px_-30px_rgb(27_120_181/0.6)] ring-1 ring-brand/40 md:w-[19rem]">
      <div aria-hidden className="relative overflow-hidden rounded-[2.4rem] bg-white text-brand">
        <div className="relative h-64">
          <Photo photo="maldives" decorative sizes="30rem" />
          <div className="absolute inset-0 bg-linear-to-t from-white via-white/40 via-30% to-transparent to-60%" />
          <span className="absolute top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-full bg-brand" />
          <div className="absolute inset-x-5 bottom-3">
            <p className="text-xs font-semibold">Sample plan</p>
            <p className="font-display text-3xl">Maldives</p>
          </div>
        </div>
        <div className="space-y-2.5 p-4">
          <p className="flex items-center gap-2 text-xs font-medium"><CalendarDays size={15} /> 4 days, 2 travellers</p>
          {plan.map(({ icon: Icon, day, text }) => (
            <div key={day} className="flex items-center gap-3 rounded-2xl p-2.5 ring-1 ring-brand/30">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white"><Icon size={17} /></span>
              <span className="text-[0.8rem] leading-tight"><span className="block font-semibold">{day}</span>{text}</span>
            </div>
          ))}
          <span className="mt-3 block rounded-full bg-brand py-3 text-center text-sm font-semibold text-white">Made for you</span>
        </div>
      </div>
    </div>
  );
}

export function Why() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(useTransform(scrollYProgress, (v) => (still ? 0.5 : v)), { stiffness: 80, damping: 22 });
  const rotateY = useTransform(p, [0.1, 0.55, 0.9], [-38, -10, 12]);
  const rotateX = useTransform(p, [0.1, 0.55, 0.9], [24, 6, -8]);
  const rotateZ = useTransform(p, [0.1, 0.55, 0.9], [14, 5, -3]);
  const y = useTransform(p, [0.1, 0.9], [90, -70]);
  const route = useTransform(p, [0.2, 0.6], [0, 1]);

  return (
    <section id="why" ref={ref} className="relative z-10 overflow-hidden bg-linear-to-b from-white to-sky py-24 md:py-36">
      <svg aria-hidden viewBox="0 0 1200 600" className="absolute inset-x-0 top-1/2 w-full -translate-y-1/2 text-brand max-lg:hidden">
        <defs><mask id="route"><m.path d="M-20 470C220 610 330 120 610 190S880 470 1010 90" fill="none" stroke="#fff" strokeWidth="14" style={{ pathLength: route }} /></mask></defs>
        <path mask="url(#route)" d="M-20 470C220 610 330 120 610 190S880 470 1010 90" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      </svg>
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_auto_1fr] lg:gap-12 xl:gap-16">
        <div>
          <Reveal><p className="caps text-brand">Why choose us</p></Reveal>
          <Heading className="heading-xl mt-4">Travel With Confidence</Heading>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-[26rem] text-lg leading-relaxed text-brand">Every detail matters when it comes to creating an unforgettable journey. We bring them together in one plan, made for you.</p>
            <Button href="#contact" variant="outline" arrow className="mt-8">Start Your Plan</Button>
          </Reveal>
        </div>
        <div className="mx-auto [perspective:1200px]">
          <m.div style={{ rotateX, rotateY, rotateZ, y }}><PlanPhone /></m.div>
        </div>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-1">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.1} className="group flex gap-4">
                <span className="grid size-13 shrink-0 place-items-center rounded-full bg-white text-brand shadow-soft ring-1 ring-brand/15 transition-colors duration-500 group-hover:bg-brand group-hover:text-white"><Icon aria-hidden size={22} strokeWidth={1.7} /></span>
                <span>
                  <h3 className="text-lg leading-snug">{title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-brand">{text}</p>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
