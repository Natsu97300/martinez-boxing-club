/**
 * « La bande » (hand-wrap wipe): a cream band sweeps across a section title on a diagonal,
 * then unrolls away to reveal the text. Once per title ([data-band]).
 * The wrapper is created by JS only, so titles are untouched without JavaScript.
 */
import { gsap } from './gsap';

function prepare(heading: HTMLElement): { text: HTMLElement; band: HTMLElement } {
  const existing = heading.querySelector<HTMLElement>(':scope > .band-wrap');
  if (existing) {
    return {
      text: existing.querySelector<HTMLElement>('.band-text')!,
      band: existing.querySelector<HTMLElement>('.band')!,
    };
  }
  const wrap = document.createElement('span');
  wrap.className = 'band-wrap';
  const text = document.createElement('span');
  text.className = 'band-text';
  while (heading.firstChild) text.append(heading.firstChild);
  const band = document.createElement('span');
  band.className = 'band';
  band.setAttribute('aria-hidden', 'true');
  wrap.append(text, band);
  heading.append(wrap);
  return { text, band };
}

export function startBands(): void {
  document.querySelectorAll<HTMLElement>('[data-band]').forEach((heading) => {
    const { text, band } = prepare(heading);
    gsap.set(text, { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set(band, { scaleX: 0, transformOrigin: 'left center' });

    gsap
      .timeline({ scrollTrigger: { trigger: heading, start: 'top 85%', toggleActions: 'play none none none' } })
      .to(band, { scaleX: 1, duration: 0.45, ease: 'power3.in' })
      // Remove the clip entirely once covered: a leftover clip-path could crop multi-line titles.
      .set(text, { clearProps: 'clipPath' })
      .set(band, { transformOrigin: 'right center' })
      .to(band, { scaleX: 0, duration: 0.6, ease: 'expo.out' });
  });
}
