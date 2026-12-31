import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button.tsx';
import { Heading } from '../components/Heading.tsx';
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
          <p className="font-medium text-brand">{item.region}</p>
          <h2 className="mt-1 text-4xl">{item.name}</h2>
          <p className="mt-5 leading-relaxed text-brand">{item.detail}</p>
          <h3 className="mt-6 text-xl">Worth planning around</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-brand">
            {item.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-sky px-4 py-3 text-brand">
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
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current!;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const step = (direction: number) => {
    const el = track.current!;
    el.scrollBy({ left: direction * (el.firstElementChild!.clientWidth + 20), behavior: 'smooth' });
  };

  return (
    <section id="destinations" className="sheet z-10 -mt-9 bg-white pt-28 pb-20 md:-mt-[100svh] md:pt-36 md:pb-28">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]">
        <div className="max-lg:shell">
          <Reveal><p className="caps text-brand">Top destinations</p></Reveal>
          <Heading className="heading-xl mt-4">Explore the World’s Most Beautiful Places</Heading>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-brand">Find inspiration for your next unforgettable escape.</p>
            <div className="mt-8 flex gap-3 text-brand">
              <button type="button" className="round-btn" aria-label="Previous destinations" disabled={edge.start} onClick={() => step(-1)}><ArrowLeft aria-hidden size={20} /></button>
              <button type="button" className="round-btn" aria-label="More destinations" disabled={edge.end} onClick={() => step(1)}><ArrowRight aria-hidden size={20} /></button>
            </div>
          </Reveal>
        </div>
        <ul ref={track} className="no-scrollbar -my-6 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 py-6 md:scroll-px-10 md:gap-5 md:px-10 lg:scroll-px-2 lg:pr-10 lg:pl-2">
          {destinations.map((d, i) => (
            <li key={d.name} className="w-[74vw] max-w-[19rem] shrink-0 snap-start">
              <Reveal delay={Math.min(i, 3) * 0.1} className="h-full">
                <button type="button" onClick={() => setSelected(d)} className="group flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] bg-brand text-left text-white shadow-soft transition-[translate,box-shadow] duration-700 ease-tide hover:-translate-y-2 hover:shadow-lift">
                  <span className="relative block aspect-[4/4.6] w-full overflow-hidden">
                    <Photo photo={d.photo} sizes="46rem" className="transition-transform duration-[1.4s] ease-tide group-hover:scale-110" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex items-center justify-between gap-3">
                      <span>
                        <span className="block font-display text-[1.7rem] leading-tight">{d.name}</span>
                        <span className="block text-sm font-medium">{d.region}</span>
                      </span>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand transition-[rotate] duration-500 ease-tide group-hover:rotate-45"><ArrowUpRight aria-hidden size={19} /></span>
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed">{d.short}</span>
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
