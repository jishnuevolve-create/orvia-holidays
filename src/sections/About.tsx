import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { MapPin } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '../components/Button.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { island } from '../lib/coastlines.ts';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section id="about" className="section-y relative -mt-px overflow-hidden bg-white">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.12fr_1fr] lg:gap-20">
        <div ref={ref} className="relative mx-auto aspect-[10/9] w-full max-w-[42rem]">
          <svg aria-hidden viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <defs>
              <clipPath id="island" clipPathUnits="objectBoundingBox"><path d={island} transform="scale(0.001)" /></clipPath>
            </defs>
            {[[76, '#f1f8fc'], [48, '#e0f0f8'], [22, '#c3e2f1']].map(([w, color]) => (
              <path key={w} d={island} fill="none" stroke={color as string} strokeWidth={w} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="absolute inset-0" style={{ clipPath: 'url(#island)' }}>
            <Photo photo="santorini" sizes="(min-width: 64rem) 44rem, 95vw" />
          </div>

          <svg aria-hidden viewBox="0 0 100 90" className="absolute inset-0 size-full overflow-visible">
            <path d="M14 24C32 4 62 8 74 46" fill="none" stroke="#fff" strokeWidth="0.55" strokeDasharray="1.6 1.6" strokeLinecap="round" />
          </svg>
          <MapPin aria-hidden className="absolute top-[20%] left-[11%] size-8 fill-brand stroke-white" />

          <m.div style={{ y: drift }} className="absolute right-0 -bottom-[7%] w-[41%] sm:right-[2%]">
            <div className="rotate-[4deg] rounded-2xl bg-white p-2 shadow-lift sm:p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Photo photo="traveller" sizes="(min-width: 64rem) 18rem, 42vw" className="object-[70%_50%]" />
              </div>
            </div>
          </m.div>
        </div>

        <Reveal>
          <p className="mb-4 text-sm font-semibold text-brand-dark">About ORVIA Holidays</p>
          <h2 className="heading-xl">Discover the World With ORVIA</h2>
          <p className="mt-4 font-display text-2xl font-semibold text-brand-dark">Your Trusted Partner in Every Journey</p>
          <div className="mt-6 max-w-[34rem] space-y-4 leading-relaxed text-muted">
            <p>
              At ORVIA Holidays Pvt. Ltd., we believe every journey deserves to be extraordinary. We are passionate about helping
              travellers discover new destinations, experience different cultures, and create memories that last a lifetime.
            </p>
            <p>
              From carefully planned holidays to personalised travel experiences, our focus is on making every journey comfortable,
              memorable, and hassle-free.
            </p>
          </div>
          <Button href="#why" arrow className="mt-8">Discover Our Story</Button>
        </Reveal>
      </div>
    </section>
  );
}
