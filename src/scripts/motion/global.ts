/**
 * Motion loaded on every page: smooth scroll, cursor, magnetic buttons,
 * « La bande » on section titles and the footer wordmark reveal.
 */
import { gsap } from './gsap';
import { withMotion } from './reduced-motion';
import { startLenis } from './lenis';
import { startCursor } from './cursor';
import { startMagnetic } from './magnetic';
import { startBands } from './band';

withMotion(({ desktop, finePointer }) => {
  const cleanups: Array<() => void> = [];
  if (desktop) cleanups.push(startLenis());
  if (desktop && finePointer) {
    cleanups.push(startCursor());
    cleanups.push(startMagnetic());
  }

  startBands();

  // Oversized « MBC » wordmark rises as the footer comes into view.
  const band = document.querySelector<HTMLElement>('.wordmark-band');
  const wordmark = band?.querySelector<HTMLElement>('.wordmark');
  if (band && wordmark) {
    gsap.fromTo(
      wordmark,
      { yPercent: 70 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom bottom', scrub: true },
      },
    );
  }

  return () => cleanups.forEach((fn) => fn());
});
