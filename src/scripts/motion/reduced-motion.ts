/**
 * Motion conditions shared by every animation module.
 * Everything animated is wrapped in gsap.matchMedia(): when `motion` is false
 * (prefers-reduced-motion: reduce), nothing is hidden and nothing moves.
 */
import { gsap } from './gsap';

export const QUERIES = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 64rem)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const;

export type Conditions = Record<keyof typeof QUERIES, boolean>;

type Setup = (conditions: Conditions, context: gsap.Context) => void | (() => void);

/** Run `setup` whenever the media conditions change; GSAP reverts everything in between. */
export function withMotion(setup: Setup): void {
  const mm = gsap.matchMedia();
  mm.add(QUERIES, (context) => {
    const conditions = context.conditions as Conditions;
    if (!conditions.motion) return;
    return setup(conditions, context);
  });
  // Full page loads only (cross-document view transitions): clean up before leaving.
  window.addEventListener('pagehide', () => mm.revert(), { once: true });
}
