/**
 * Discreet custom cursor: a small cream dot that follows the pointer with a lerp,
 * and turns into a « Voir » pill over elements marked [data-cursor="view"].
 * Desktop with a fine pointer only; the native cursor stays visible.
 */
import { gsap } from './gsap';

export function startCursor(): () => void {
  const el = document.createElement('div');
  el.className = 'cursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<span class="cursor-dot"></span><span class="cursor-label">Voir</span>';
  document.body.append(el);

  gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
  const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
  let visible = false;

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (!visible) {
      gsap.set(el, { x: e.clientX, y: e.clientY });
      gsap.to(el, { autoAlpha: 1, duration: 0.2 });
      visible = true;
    }
    xTo(e.clientX);
    yTo(e.clientY);
  };
  const onOver = (e: PointerEvent) => {
    const target = e.target instanceof Element ? e.target.closest('[data-cursor="view"]') : null;
    el.classList.toggle('is-view', target !== null);
  };
  const onLeave = () => {
    gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    visible = false;
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerover', onOver, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return () => {
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerover', onOver);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    el.remove();
  };
}
