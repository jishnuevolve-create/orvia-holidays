import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button.tsx';
import { Modal } from '../components/Modal.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { destinations, type Destination } from '../content/site.ts';
import { useEnquiry } from '../lib/enquiry-context.tsx';

function DestinationDetail({ item, onClose }: { item: Destination; onClose: () => void }) {
  const { openEnquiry } = useEnquiry();
  return (
    <Modal label={`${item.name}, ${item.region}`} onClose={onClose} className="w-[60rem]">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[34rem]">
          <Photo photo={item.photo} sizes="(min-width: 48rem) 30rem, 94vw" />
        </div>
        <div className="p-7 md:p-10">
          <p className="font-medium text-brand-dark">{item.region}</p>
          <h2 className="mt-1 text-5xl leading-none">{item.name}</h2>
          <p className="mt-5 leading-relaxed text-muted">{item.detail}</p>
          <h3 className="mt-6 text-2xl">Worth planning around</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-brand">
            {item.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-sky px-4 py-3 text-deep">
            <CalendarDays aria-hidden size={20} className="mt-0.5 shrink-0 text-brand" /> {item.season}
          </p>
          <Button
            arrow
            className="mt-7 w-full"
            onClick={() => {
              onClose();
              // Wait for the dialog to unmount, so it does not take focus back.
              setTimeout(() => openEnquiry({ destination: item.name }), 50);
            }}
          >
            Plan a trip to {item.name}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export function Destinations() {
  const [selected, setSelected] = useState<Destination | null>(null);
  return (
    <section id="destinations" className="section-y">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="heading-xl max-w-[38rem]">Explore the World&rsquo;s Most Beautiful Places</h2>
          <p className="max-w-[20rem] text-lg text-muted">Find inspiration for your next unforgettable escape.</p>
        </Reveal>
        <ul className="mt-12 grid auto-rows-[20rem] gap-4 sm:grid-cols-2 lg:auto-rows-[19rem] lg:grid-cols-12 lg:gap-5">
          {destinations.map((d, i) => (
            <li key={d.name} className={d.span}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelected(d)}
                  className="group relative block size-full overflow-hidden rounded-3xl bg-shoal text-left text-white"
                >
                  <Photo
                    photo={d.photo}
                    sizes={i === 0 ? '(min-width: 64rem) 58vw, 100vw' : '(min-width: 64rem) 40vw, (min-width: 40rem) 60vw, 130vw'}
                    className="transition-transform duration-1000 ease-tide group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-abyss/95 via-abyss/60 via-40% to-transparent to-80%" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-7">
                    <span>
                      <span className="block text-sm font-medium text-white/90">{d.region}</span>
                      <span className={`block font-display leading-none font-semibold ${i === 0 ? 'mt-1 text-5xl md:text-6xl' : 'mt-0.5 text-[2.4rem]'}`}>{d.name}</span>
                      <span className="mt-2.5 block max-w-[24rem] text-[0.95rem] leading-snug text-white/95">{d.short}</span>
                    </span>
                    <span className="flex h-12 shrink-0 items-center rounded-full bg-white px-3.5 font-semibold text-deep">
                      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-tide group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
                        <span className="overflow-hidden text-sm whitespace-nowrap"><span className="pr-2">Explore<span className="sr-only"> Destination</span></span></span>
                      </span>
                      <ArrowUpRight aria-hidden size={20} />
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {selected && <DestinationDetail item={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
