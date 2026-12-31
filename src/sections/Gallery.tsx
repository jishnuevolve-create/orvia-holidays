import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { Heading } from '../components/Heading.tsx';
import { Modal } from '../components/Modal.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { photos, photoUrl } from '../content/images.ts';
import { gallery } from '../content/site.ts';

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
  const arrow = 'grid size-12 place-items-center rounded-full bg-sky text-deep transition-colors hover:bg-shoal';
  return (
    <Modal label="Photo gallery" onClose={onClose} className="w-[72rem]">
      <div className="h-[min(72dvh,46rem)] bg-abyss">
        <img key={photo} src={photoUrl(photo, 1600, 80)} alt={photos[photo].alt} className="size-full object-contain" />
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-7">
        <p aria-live="polite">
          <span className="block font-display text-xl text-deep">{label}</span>
          <span className="text-sm text-muted">Photo {index + 1} of {gallery.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous photo" className={arrow} onClick={() => onChange((index - 1 + gallery.length) % gallery.length)}><ChevronLeft aria-hidden /></button>
          <button type="button" aria-label="Next photo" className={arrow} onClick={() => onChange((index + 1) % gallery.length)}><ChevronRight aria-hidden /></button>
        </div>
      </div>
    </Modal>
  );
}

/** Two rows of photos that glide in opposite directions as the page moves. */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const ahead = useTransform(scrollYProgress, [0, 1], ['2%', '-26%']);
  const back = useTransform(scrollYProgress, [0, 1], ['-26%', '2%']);
  const half = gallery.length / 2;

  return (
    <section id="gallery" ref={ref} className="sheet z-10 overflow-clip bg-white py-24 md:py-32">
      <div className="shell text-center">
        <Reveal><p className="caps text-brand-dark">Gallery</p></Reveal>
        <Heading accent="Favourite Escape" className="heading-xl mt-4">Explore Your Next</Heading>
      </div>
      <div className="mt-14 space-y-4 md:space-y-5">
        {[gallery.slice(0, half), gallery.slice(half)].map((row, r) => (
          <m.ul key={r} style={{ x: r ? back : ahead }} className="flex w-max gap-4 px-4 md:gap-5">
            {row.map((g, i) => (
              <li key={g.photo} className={(i + r) % 2 ? 'w-[17rem] md:w-[25rem]' : 'w-[24rem] md:w-[39rem]'}>
                <button type="button" onClick={() => setOpen(r * half + i)} aria-label={`${g.label}: view larger photo`} className="group relative block h-56 w-full overflow-hidden rounded-[1.75rem] bg-brand md:h-80">
                  <Photo photo={g.photo} sizes="42rem" className="transition-transform duration-[1.4s] ease-tide group-hover:scale-110" />
                  <span className="absolute inset-0 bg-linear-to-t from-abyss/70 to-transparent to-50%" />
                  <span className="absolute bottom-5 left-6 font-display text-xl text-white md:text-2xl">{g.label}</span>
                </button>
              </li>
            ))}
          </m.ul>
        ))}
      </div>
      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
