import { ArrowUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { company } from '../config/company.ts';
import { BrandIcon } from './BrandIcons.tsx';

const round = 'grid size-13 place-items-center rounded-full shadow-lift transition-[transform,background-color,opacity] duration-300 hover:-translate-y-0.5';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [tucked, setTucked] = useState(true);
  const [note, setNote] = useState(false);
  useEffect(() => {
    // Neither button sits over a card: back to top waits for the end of the page, and on phones
    // WhatsApp tucks away while scrolling down and returns on the way up.
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const atEnd = y + window.innerHeight > document.documentElement.scrollHeight - 200;
      setShowTop(atEnd);
      if (y < window.innerHeight / 2) setTucked(true);
      else if (atEnd || y < last - 4) setTucked(false);
      else if (y > last + 4) setTucked(true);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappLook = `${round} bg-brand text-white ring-2 ring-white hover:bg-white hover:text-brand hover:ring-brand`;
  return (
    <div className={`fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 transition-opacity duration-300 md:right-6 md:bottom-6 ${tucked ? 'max-md:invisible max-md:opacity-0' : ''}`}>
      <a
        href="#home"
        aria-label="Back to top"
        inert={!showTop}
        className={`${round} bg-white text-brand hover:bg-sky ${showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
      >
        <ArrowUp aria-hidden size={20} />
      </a>
      {company.whatsapp ? (
        <a
          href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello ORVIA, I would like to plan a trip.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ORVIA on WhatsApp (opens in a new tab)"
          className={whatsappLook}
        >
          <BrandIcon name="WhatsApp" size={26} />
        </a>
      ) : (
        <div className="relative">
          {note && (
            <div role="status" className="absolute right-0 bottom-16 w-64 rounded-2xl bg-white p-4 pr-10 text-sm text-brand shadow-lift ring-1 ring-brand/10">
              [WhatsApp number to be added.] For now, <a href="#contact" onClick={() => setNote(false)} className="font-semibold text-brand underline">send a consultation request</a>.
              <button type="button" onClick={() => setNote(false)} aria-label="Dismiss" className="absolute top-1 right-1 grid size-9 place-items-center rounded-full hover:bg-sky">
                <X aria-hidden size={16} />
              </button>
            </div>
          )}
          <button type="button" aria-label="Chat with ORVIA on WhatsApp" aria-expanded={note} onClick={() => setNote(!note)} className={whatsappLook}>
            <BrandIcon name="WhatsApp" size={26} />
          </button>
        </div>
      )}
    </div>
  );
}
