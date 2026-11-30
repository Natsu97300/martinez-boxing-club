/** Smooth scroll (desktop only), driven by GSAP's ticker so ScrollTrigger stays in sync. */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenis;
}

export function startLenis(): () => void {
  lenis = new Lenis({ anchors: true, lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to a position, through Lenis when it is running. */
export function scrollToY(y: number): void {
  if (lenis) lenis.scrollTo(y, { duration: 0.8 });
  else window.scrollTo({ top: y });
}
