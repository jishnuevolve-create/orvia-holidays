import { ArrowUpRight } from 'lucide-react';
import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button.tsx';
import { Heading } from '../components/Heading.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { services } from '../content/site.ts';
import { useEnquiry } from '../lib/enquiry-context.tsx';
import { scrollToY } from '../lib/scroll.ts';

/** On wide screens the section holds still while scrolling carries the cards past. Elsewhere they swipe. */
export function Services() {
  const { openEnquiry } = useEnquiry();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (p) => -Math.min(1, Math.max(0, (p - 0.06) / 0.88)) * distance);

  useEffect(() => {
    const measure = () => {
      const el = track.current!;
      setDistance(window.matchMedia('(min-width: 64rem)').matches ? Math.max(0, el.scrollWidth - el.parentElement!.clientWidth) : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  /** Keyboard users tabbing to a card outside the view bring it in. */
  const revealCard = (index: number, el: HTMLElement) => {
    if (!distance || !el.matches(':focus-visible')) return;
    const top = section.current!.offsetTop;
    const range = section.current!.offsetHeight - window.innerHeight;
    scrollToY(top + range * (0.06 + (0.88 * index) / (services.length - 1)));
  };

  return (
    <section id="services" ref={section} className="sheet z-10 bg-brand text-white lg:h-[280vh]">
      <div className="items-center gap-14 pt-28 pb-20 md:pb-28 lg:sticky lg:top-0 lg:grid lg:h-svh lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:overflow-clip lg:pt-20 lg:pb-0 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]">
        <div className="max-lg:shell">
          <Reveal><p className="caps text-white">Our services</p></Reveal>
          <Heading onDark className="heading-xl mt-4">Travel Solutions Designed Around You</Heading>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-white">Six ways to travel, each one planned with you from the first idea to the journey home.</p>
            <Button href="#contact" variant="glass" arrow className="mt-8">Plan Your Trip</Button>
          </Reveal>
          <div aria-hidden className="mt-12 h-0.5 max-w-[24rem] overflow-hidden rounded-full bg-white/30 max-lg:hidden">
            <m.div style={{ scaleX: scrollYProgress }} className="size-full origin-left bg-white" />
          </div>
        </div>
        <div className="max-lg:mt-12 lg:overflow-x-clip lg:mask-r-from-100% lg:mask-l-from-96% lg:py-10 lg:pl-8">
          <m.ul ref={track} style={{ x }} className="no-scrollbar flex gap-5 max-lg:snap-x max-lg:scroll-px-5 max-lg:overflow-x-auto max-lg:px-5 md:max-lg:scroll-px-10 md:max-lg:px-10 lg:w-max lg:pr-10">
            {services.map((s, i) => (
              <li key={s.title} className="w-[80vw] max-w-[23rem] shrink-0 snap-start">
                <button
                  type="button"
                  onFocus={(e) => revealCard(i, e.currentTarget)}
                  onClick={() => openEnquiry({ service: s.title })}
                  className="group flex h-full w-full flex-col rounded-[2rem] bg-white p-3 text-left text-brand"
                >
                  <span className="relative block aspect-[5/4] w-full overflow-hidden lg:aspect-auto lg:h-[clamp(9rem,34svh,18rem)] rounded-3xl bg-brand">
                    <Photo photo={s.photo} sizes="36rem" className="transition-transform duration-[1.4s] ease-tide group-hover:scale-110" />
                  </span>
                  <span className="flex flex-1 flex-col px-3 pt-5 pb-3">
                    <span className="font-display text-[1.55rem] leading-tight">{s.title}</span>
                    <span className="mt-2.5 mb-6 leading-relaxed">{s.text}</span>
                    <span className="mt-auto flex items-center justify-between font-semibold">
                      Enquire now
                      <span className="grid size-11 place-items-center rounded-full bg-brand text-white transition-[rotate] duration-500 ease-tide group-hover:rotate-45"><ArrowUpRight aria-hidden size={19} /></span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </m.ul>
        </div>
      </div>
    </section>
  );
}
