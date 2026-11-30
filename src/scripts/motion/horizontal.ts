/**
 * « Nos cours »: cards revealed with a clip-path, then (desktop) a pinned horizontal scroll.
 * Mobile keeps the native scroll-snap row, without pin.
 */
import { gsap } from './gsap';
import { scrollToY } from './lenis';
import type { Conditions } from './reduced-motion';

export function setupCourses({ desktop }: Conditions): (() => void) | undefined {
  const section = document.querySelector<HTMLElement>('.courses');
  const rail = section?.querySelector<HTMLElement>('.rail');
  const track = rail?.querySelector<HTMLElement>('.track');
  if (!section || !rail || !track) return;

  const cards = track.querySelectorAll<HTMLElement>('.course-card');
  gsap.fromTo(
    cards,
    { clipPath: 'inset(100% 0% 0% 0%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.1,
      stagger: 0.08,
      // Remove the clip once revealed, so the photo can open beyond the card on hover.
      clearProps: 'clipPath',
      scrollTrigger: { trigger: rail, start: 'top 85%', toggleActions: 'play none none none' },
    },
  );

  if (!desktop) return;

  section.classList.add('is-pinned');
  const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
  if (distance() === 0) {
    section.classList.remove('is-pinned');
    return;
  }

  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: rail,
      start: 'center center',
      end: () => '+=' + distance(),
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });

  // Keyboard: a focused card off-screen (translated) is brought into view by scrolling the page.
  const onFocus = (e: FocusEvent) => {
    const slide = e.target instanceof Element ? e.target.closest<HTMLElement>('.slide') : null;
    const st = tween.scrollTrigger;
    if (!slide || !st) return;
    const progress = Math.min(1, slide.offsetLeft / distance());
    scrollToY(st.start + progress * (st.end - st.start));
  };
  track.addEventListener('focusin', onFocus);

  return () => {
    track.removeEventListener('focusin', onFocus);
    section.classList.remove('is-pinned');
  };
}
