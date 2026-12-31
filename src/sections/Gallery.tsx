import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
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
          <span className="block font-display text-2xl font-semibold text-deep">{label}</span>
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

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="gallery" className="section-y">
      <div className="shell">
        <Reveal><h2 className="heading-xl mx-auto max-w-[34rem] text-center">Explore Your Next Favourite Escape</h2></Reveal>
        <ul className="mt-12 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <li key={g.photo} className={g.span}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`${g.label}: view larger photo`}
                  className="group relative block size-full overflow-hidden rounded-2xl bg-shoal md:rounded-3xl"
                >
                  <Photo photo={g.photo} sizes="(min-width: 48rem) 45vw, 90vw" className="transition-transform duration-1000 ease-tide group-hover:scale-[1.07]" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-deep transition-[opacity,transform] duration-300 sm:text-sm md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                    {g.label}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
