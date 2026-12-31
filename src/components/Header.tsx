import { useEffect, useState } from 'react';
import { NAV } from '../config/company.ts';
import { Button } from './Button.tsx';
import { Logo } from './Logo.tsx';

function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -64% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 64rem)');
    const onWide = () => setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const solid = scrolled || open;
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={`mx-auto max-w-[80rem] rounded-[1.75rem] ring-1 transition-[background-color,box-shadow] duration-500 ${
          solid ? 'bg-white/95 shadow-soft ring-brand/10 backdrop-blur-xl' : 'bg-transparent ring-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4 py-2 pr-2.5 pl-5 md:pl-7">
          <a href="#home" aria-label="ORVIA Holidays, back to top" className="relative shrink-0 rounded-lg">
            <Logo className={`h-13 transition-opacity duration-500 lg:h-15 ${solid ? '' : 'opacity-0'}`} />
            <span aria-hidden className={`absolute inset-0 transition-opacity duration-500 ${solid ? 'opacity-0' : ''}`}><Logo onDark className="h-13 lg:h-15" /></span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center xl:gap-1">
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    className={`relative block rounded-full px-2.5 py-2.5 text-[0.85rem] font-medium whitespace-nowrap transition-colors duration-300 after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100 xl:px-4 xl:after:inset-x-4 ${solid ? 'text-brand hover:text-brand aria-[current]:text-brand' : 'text-white'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href="#contact" variant={solid ? 'primary' : 'glass'} className="min-h-12! max-sm:hidden">Plan Your Trip</Button>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(!open)}
              className="grid size-12 place-items-center rounded-full bg-sky text-brand lg:hidden"
            >
              <span aria-hidden className="relative block h-3.5 w-5">
                <span className={`absolute inset-x-0 top-0 h-0.5 rounded bg-current transition-transform duration-300 ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
                <span className={`absolute inset-x-0 top-1.5 h-0.5 rounded bg-current transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
                <span className={`absolute inset-x-0 top-3 h-0.5 rounded bg-current transition-transform duration-300 ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-tide lg:hidden ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <nav aria-label="Mobile" className="overflow-hidden">
            <ul className="max-h-[70dvh] overflow-y-auto border-t border-brand/10 px-3 py-3">
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? 'location' : undefined}
                    className="block rounded-2xl px-4 py-2.5 font-display text-xl text-brand aria-[current]:bg-sky aria-[current]:text-brand"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="px-1 pt-3 sm:hidden">
                <Button href="#contact" arrow className="w-full" onClick={() => setOpen(false)}>Plan Your Trip</Button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
