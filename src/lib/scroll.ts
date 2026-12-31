import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis: Lenis | undefined;

/** Weighted scrolling for wheel and anchor links. Touch and reduced-motion visitors keep native scrolling. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const instance = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { duration: 1.6 } });
  lenis = instance;
  return () => {
    instance.destroy();
    lenis = undefined;
  };
}

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else target.scrollIntoView();
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true });
  else window.scrollTo(0, y);
}
