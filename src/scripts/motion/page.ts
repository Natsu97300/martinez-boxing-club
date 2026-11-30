/**
 * Secondary pages: one orchestrated intro per page — the h1 rises line by line (masked),
 * then the intro text. Everything else stays still, apart from « La bande » on section titles.
 */
import { gsap, SplitText } from './gsap';
import { withMotion } from './reduced-motion';

withMotion(() => {
  const header = document.querySelector<HTMLElement>('.page-header');
  const title = header?.querySelector<HTMLElement>('.page-title');
  if (!header || !title) return;

  const split = SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      gsap.set(title, { opacity: 1 });
      return gsap.fromTo(self.lines, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.08, delay: 0.1 });
    },
  });

  gsap.fromTo(
    header.querySelectorAll('[data-hero-in]'),
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.45 },
  );

  return () => split.revert();
});
