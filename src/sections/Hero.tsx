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
  const label = 'block text-xs font-semibold text-brand';
  const input = 'block h-7 w-full bg-transparent text-[0.95rem] font-medium text-brand outline-none placeholder:text-brand';
  return (
    <form onSubmit={submit} aria-label="Start planning" className="flex flex-col gap-1 rounded-[2rem] bg-white p-2 text-brand shadow-lift md:flex-row md:items-center md:rounded-full">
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
      <button type="submit" className="group flex h-14 shrink-0 items-center justify-center gap-2.5 rounded-full bg-brand px-5 font-semibold text-white ring-2 ring-brand transition-colors duration-300 hover:bg-white hover:text-brand">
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
      <div className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-brand text-white md:sticky md:top-0 md:h-svh md:min-h-[42rem] md:justify-center">
        <m.div style={{ scale }} className="absolute inset-0 -z-10 origin-[50%_42%] max-md:bottom-[45%] md:-right-[26%]">
          <div className="arrive absolute inset-0 origin-[50%_42%]"><Photo photo="hero" priority sizes="(min-width: 48rem) 140vw, 180vh" /></div>
        </m.div>
        <div className="absolute inset-0 -z-10 max-md:hidden bg-linear-to-r from-brand/95 via-brand/70 via-38% to-transparent to-72% max-lg:via-60% max-lg:to-110%" />
        <div className="absolute inset-x-0 top-0 -z-10 h-28 md:h-48 bg-linear-to-b from-brand/80 to-transparent" />

        {/* On phones the blue starts just above the text, whatever the screen height. */}
        <div className="relative max-md:before:absolute max-md:before:inset-x-0 max-md:before:top-0 max-md:before:bottom-0 max-md:before:-z-10 max-md:before:bg-linear-to-b max-md:before:from-transparent max-md:before:to-brand max-md:before:to-[7rem]">
          <m.div style={{ y: lift, opacity: fade }} className="shell pt-28 pb-16 md:pt-24 md:pb-16">
            <p className="rise caps text-white">Your trusted travel partner</p>
            <Heading as="h1" onDark className="mt-5 max-w-[56rem] [text-wrap:wrap] text-[clamp(2.4rem,12.4vw,3.4rem)] md:text-[clamp(3rem,6vw,5.4rem)] leading-[1.02]">{'Your Journey\nBegins With ORVIA'}</Heading>
            <p className="rise mt-5 max-w-[31rem] text-lg leading-relaxed text-white [animation-delay:0.15s]">
              Discover extraordinary destinations. Experience unforgettable journeys.
            </p>
            <div className="rise relative z-10 mt-8 max-w-[47rem] [animation-delay:0.3s]"><TripBar /></div>
            <ul className="rise mt-9 grid gap-3 [animation-delay:0.45s] max-lg:hidden lg:flex">
              {promises.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3 rounded-full bg-brand p-1.5 pr-6">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-brand"><Icon aria-hidden size={20} strokeWidth={1.7} /></span>
                  <span className="text-sm"><strong className="block font-semibold">{title}</strong><span className="text-white">{text}</span></span>
                </li>
              ))}
            </ul>
          </m.div>
        </div>

      </div>
    </section>
  );
}
