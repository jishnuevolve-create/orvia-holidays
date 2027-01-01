import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScroll, useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { Heading } from '../components/Heading.tsx';
import { Modal } from '../components/Modal.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { photos, photoUrl } from '../content/images.ts';
import { gallery } from '../content/site.ts';
import { scrollToY } from '../lib/scroll.ts';

function Lightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const { photo, label } = gallery[index]!;
  useEffect(() => {
    const move = (step: number) => onChange((index + step + gallery.length) % gallery.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onChange]);
  const arrow = 'grid size-12 place-items-center rounded-full bg-sky text-brand transition-colors hover:bg-brand hover:text-white';
  return (
    <Modal label="Photo gallery" onClose={onClose} className="w-[72rem]">
      <div className="bg-sky h-[min(72dvh,46rem)]">
        <img key={photo} src={photoUrl(photo, 1600, 80)} alt={photos[photo].alt} className="size-full object-contain" />
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-7">
        <p aria-live="polite">
          <span className="block font-display text-xl text-brand">{label}</span>
          <span className="text-sm text-brand">Photo {index + 1} of {gallery.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous photo" className={arrow} onClick={() => onChange((index - 1 + gallery.length) % gallery.length)}><ChevronLeft aria-hidden /></button>
          <button type="button" aria-label="Next photo" className={arrow} onClick={() => onChange((index + 1) % gallery.length)}><ChevronRight aria-hidden /></button>
        </div>
      </div>
    </Modal>
  );
}

const COUNT = gallery.length;

/** One photo on the ring. `turn` is the number of the photo now at the front. */
function Orbiter({ index, turn, onOpen, onFocus }: { index: number; turn: MotionValue<number>; onOpen: () => void; onFocus: () => void }) {
  const { photo, label } = gallery[index]!;
  const angle = useTransform(turn, (t) => ((index - t) / COUNT) * 2 * Math.PI);
  // 1 at the front of the ring, 0 at the far side.
  const near = useTransform(angle, (a) => (Math.cos(a) + 1) / 2);
  const transform = useTransform(angle, (a) => {
    const scale = 0.26 + 0.74 * ((Math.cos(a) + 1) / 2) ** 2;
    return `translate(-50%, -50%) translate(calc(var(--rx) * ${Math.sin(a).toFixed(4)}), calc(var(--ry) * ${Math.cos(a).toFixed(4)})) scale(${scale.toFixed(4)})`;
  });
  const zIndex = useTransform(near, (d) => Math.round(d * 100));
  const labelOpacity = useTransform(near, (d) => Math.min(1, Math.max(0, (d - 0.88) / 0.1)));
  return (
    <m.li style={{ transform, zIndex }} className="absolute top-[54%] md:top-1/2 left-1/2 w-(--w) motion-reduce:static motion-reduce:w-auto motion-reduce:transform-none!">
      <button
        type="button"
        onClick={onOpen}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && onFocus()}
        aria-label={`${label}: view larger photo`}
        className="group relative block aspect-3/2 w-full overflow-hidden rounded-[1.75rem] bg-brand shadow-lift"
      >
        <Photo photo={photo} sizes="34rem" className="transition-transform duration-[1.4s] ease-tide group-hover:scale-110" />
        <m.span style={{ opacity: labelOpacity }} className="absolute bottom-4 left-4 rounded-full bg-white px-5 py-2 font-display text-lg text-brand motion-reduce:opacity-100!">{label}</m.span>
      </button>
    </m.li>
  );
}

/**
 * The photos travel around the heading on a tilted ring, like the plane around the O in the logo.
 * They pass small behind the words and large in front of them, and each one rests at the front for a moment.
 */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const turn = useTransform(scrollYProgress, (v) => {
    const at = v * (COUNT - 1);
    const step = Math.floor(at);
    const f = at - step;
    return step + (f < 0.5 ? 4 * f ** 3 : 1 - (2 - 2 * f) ** 3 / 2);
  });

  // Keyboard visitors: bring the focused photo round to the front.
  const bringToFront = (index: number) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (index / (COUNT - 1)) * (el.offsetHeight - window.innerHeight));
  };

  return (
    <section id="gallery" ref={ref} className="sheet z-10 h-[420vh] bg-white motion-reduce:h-auto">
      <div className="sticky top-0 isolate h-svh overflow-clip [--rx:58vw] [--ry:26svh] [--w:min(76vw,46svh)] md:[--rx:min(42vw,46rem)] md:[--ry:28svh] md:[--w:min(40vw,52svh)] motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
        <div aria-hidden className="absolute top-[54%] md:top-1/2 left-1/2 h-[calc(var(--ry)*2)] w-[calc(var(--rx)*2)] -translate-1/2 rounded-[50%] border-2 border-dashed border-brand/35 motion-reduce:hidden" />
        <div className="shell pointer-events-none absolute inset-x-0 top-[44%] md:top-[42%] z-50 -translate-y-1/2 text-center motion-reduce:static motion-reduce:translate-y-0">
          <Reveal><p className="caps text-brand">Gallery</p></Reveal>
          <Heading className="heading-xl mx-auto mt-3 max-w-[9em] md:max-w-[12em]">Explore Your Next Favourite Escape</Heading>
        </div>
        <ul className="motion-reduce:shell motion-reduce:mt-12 motion-reduce:grid motion-reduce:gap-4 motion-reduce:sm:grid-cols-2 motion-reduce:lg:grid-cols-4">
          {gallery.map((g, i) => <Orbiter key={g.photo} index={i} turn={turn} onOpen={() => setOpen(i)} onFocus={() => bringToFront(i)} />)}
        </ul>
      </div>
      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
