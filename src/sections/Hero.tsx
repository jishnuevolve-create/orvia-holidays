import { Compass, HeartHandshake, Route, Search } from 'lucide-react';
import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useState, type FormEvent } from 'react';
import { DateField } from '../components/DateField.tsx';
import { Heading } from '../components/Heading.tsx';
import { Photo } from '../components/Photo.tsx';
import { destinations } from '../content/site.ts';
import { useEnquiry } from '../lib/enquiry-context.tsx';

const promises = [
  { icon: Compass, title: 'Personalised', text: 'Planned around you' },
  { icon: HeartHandshake, title: 'Assisted', text: 'Support at every step' },
  { icon: Route, title: 'Hassle-free', text: 'Every detail handled' },
];

/** Starts an enquiry: whatever is chosen here is already filled in when the form comes into view. */
function TripBar() {
  const { openEnquiry } = useEnquiry();
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    openEnquiry({ destination: destination.trim(), travelDate, travellers });
  };
  const cell = 'flex-1 rounded-3xl px-5 py-2.5 text-left transition-colors hover:bg-sky focus-within:bg-sky';
  const label = 'block text-xs font-semibold text-brand-dark';
  const input = 'block h-7 w-full bg-transparent text-[0.95rem] font-medium text-ink outline-none placeholder:text-muted';
  return (
    <form onSubmit={submit} aria-label="Start planning" className="flex flex-col gap-1 rounded-[2rem] bg-white p-2 text-ink shadow-lift md:flex-row md:items-center md:rounded-full">
      <div className={`${cell} md:flex-[1.25]`}>
        <label htmlFor="trip-where" className={label}>Where to?</label>
        <input id="trip-where" list="trip-ideas" maxLength={120} autoComplete="off" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Any destination" className={input} />
        <datalist id="trip-ideas">{destinations.map((d) => <option key={d.name} value={d.name} />)}</datalist>
      </div>
      <div className="flex md:flex-[1.9]">
        <div className={`${cell} [&_button]:h-7 [&_button]:text-[0.95rem] [&_button]:font-medium`}>
          <span className={label}>When?</span>
          <DateField bare id="trip-when" label="Travel date" placeholder="Add a date" value={travelDate} onChange={setTravelDate} />
        </div>
        <div className={cell}>
          <label htmlFor="trip-who" className={label}>Travellers</label>
          <input id="trip-who" type="number" inputMode="numeric" min={1} max={500} value={travellers} onChange={(e) => setTravellers(e.target.value)} className={input} />
        </div>
      </div>
      <button type="submit" className="group flex h-14 shrink-0 items-center justify-center gap-2.5 rounded-full bg-brand px-5 font-semibold text-white transition-colors duration-300 hover:bg-deep">
        <Search aria-hidden size={20} className="transition-transform duration-500 ease-tide group-hover:scale-110 group-hover:-rotate-12" /> Plan it
      </button>
    </form>
  );
}

/** Scrolling walks you down the jetty while the next section slides over the water. */
export function Hero() {
  const { scrollY } = useScroll();
  // 0 at the top, 1 after one screen of scrolling.
  const p = useTransform(scrollY, (y) => (y ? Math.min(1, y / window.innerHeight) : 0));
  const scale = useTransform(p, [0, 1], [1, 1.7]);
  const lift = useTransform(p, [0, 0.8], [0, -140]);
  const fade = useTransform(p, [0.2, 0.75], [1, 0]);

  return (
    <section id="home" className="relative md:h-[200svh]">
      <div className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-abyss text-white md:sticky md:top-0 md:h-svh md:min-h-[42rem] md:justify-center">
        <m.div style={{ scale }} className="absolute inset-0 -z-10 origin-[50%_42%] md:-right-[26%]">
          <div className="arrive absolute inset-0 origin-[50%_42%]"><Photo photo="hero" priority sizes="(min-width: 48rem) 140vw, 180vh" /></div>
        </m.div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-abyss via-abyss/30 to-abyss/45 md:bg-linear-to-r md:from-abyss/90 md:via-abyss/45 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-abyss/80 to-transparent" />

        <m.div style={{ y: lift, opacity: fade }} className="shell pt-28 pb-24 md:pt-24 md:pb-16">
          <p className="rise caps text-glow">Your trusted travel partner</p>
          <Heading as="h1" onDark accent="Begins With ORVIA" className="mt-5 max-w-[56rem] [text-wrap:wrap] text-[clamp(2.4rem,12.4vw,3.4rem)] md:text-[clamp(3rem,6vw,5.4rem)] leading-[1.02]">Your Journey</Heading>
          <p className="rise mt-5 max-w-[31rem] text-lg leading-relaxed text-white/90 [animation-delay:0.15s]">
            Discover extraordinary destinations. Experience unforgettable journeys.
          </p>
          <div className="rise relative z-10 mt-8 max-w-[47rem] [animation-delay:0.3s]"><TripBar /></div>
          <ul className="rise mt-9 grid gap-x-10 gap-y-4 [animation-delay:0.45s] max-md:hidden md:flex">
            {promises.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-white/12 text-glow ring-1 ring-white/25 backdrop-blur-md"><Icon aria-hidden size={20} strokeWidth={1.7} /></span>
                <span className="text-sm"><strong className="block font-semibold">{title}</strong><span className="text-white/80">{text}</span></span>
              </li>
            ))}
          </ul>
        </m.div>

      </div>
    </section>
  );
}
