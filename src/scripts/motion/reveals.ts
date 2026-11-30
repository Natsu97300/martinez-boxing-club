/** Section-by-section motion for the homepage (CLAUDE.md §4.4). One intention per element. */
import { gsap, SplitText } from './gsap';
import type { Conditions } from './reduced-motion';

function one<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}
function all<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll<T>(selector)];
}

/** Hero: slow Ken Burns, line-by-line masked title, then the rest; parallax + darkening on scroll. */
export function hero(): void {
  const section = one('.hero');
  const title = section ? one('.hero-title', section) : null;
  if (!section || !title) return;

  const img = one('.media img', section);
  if (img) gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 2.4, ease: 'power2.out' });

  SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      gsap.set(title, { opacity: 1 });
      return gsap.fromTo(self.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.09, delay: 0.2 });
    },
  });

  gsap.fromTo(
    all('[data-hero-in]', section),
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.7 },
  );

  const media = one('.media', section);
  const dim = one('.dim', section);
  if (media) {
    gsap.to(media, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  if (dim) {
    gsap.to(dim, {
      opacity: 0.65,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
}

/**
 * Paragraphs can't carry the aria-label SplitText adds by default (axe: aria-prohibited-attr).
 * Instead: the split copy is hidden from assistive tech and a plain sr-only copy is read.
 * Returns a cleanup that removes the copy when the split is reverted.
 */
function readableSplitCopy(el: HTMLElement): () => void {
  const copy = document.createElement(el.tagName);
  copy.className = 'sr-only';
  copy.textContent = el.textContent;
  el.before(copy);
  return () => copy.remove();
}

/** Manifesto: words go from 20 % to 100 % opacity as the reader scrolls. */
export function manifesto(): (() => void) | undefined {
  const statement = one('.manifesto .statement');
  if (!statement) return;
  const removeCopy = readableSplitCopy(statement);
  SplitText.create(statement, {
    type: 'words',
    aria: 'hidden',
    autoSplit: true,
    onSplit(self) {
      return gsap.fromTo(
        self.words,
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
    },
  });
  return removeCopy;
}

/** Practical info: the three flyer blocks arrive in sequence; « 100 » counts up. */
export function practicalInfo(): (() => void) | undefined {
  const bento = one('.infos .bento');
  if (!bento) return;
  gsap.fromTo(
    all('.cell', bento),
    { opacity: 0, y: 32 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      scrollTrigger: { trigger: bento, start: 'top 80%', toggleActions: 'play none none none' },
    },
  );

  const figure = one('.cell--tarif .figure', bento);
  const target = figure ? Number.parseInt(figure.textContent ?? '', 10) : Number.NaN;
  if (!figure || Number.isNaN(target)) return;

  // The final value stays in the DOM text for assistive tech once counting is over.
  figure.setAttribute('aria-hidden', 'true');
  figure.textContent = '0';
  const counter = { value: 0 };
  gsap.to(counter, {
    value: target,
    duration: 1.4,
    ease: 'power2.out',
    delay: 0.25,
    onUpdate: () => {
      figure.textContent = String(Math.round(counter.value));
    },
    onComplete: () => figure.removeAttribute('aria-hidden'),
    scrollTrigger: { trigger: figure, start: 'top 85%', toggleActions: 'play none none none' },
  });

  return () => {
    figure.textContent = String(target);
    figure.removeAttribute('aria-hidden');
  };
}

/** Values: each value lights up as it crosses the reading zone, beside the sticky intro. */
export function values(): void {
  all('.values .value').forEach((value) => {
    gsap.fromTo(
      value,
      { opacity: 0.25 },
      {
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: value, start: 'top 80%', end: 'top 50%', scrub: true },
      },
    );
  });
}

/** Transmission: photo opens from the centre (clip-path inset), quote appears character by character. */
export function transmission(): (() => void) | undefined {
  const section = one('.transmission');
  if (!section) return;
  let removeCopy: (() => void) | undefined;
  const media = one('.media', section);
  if (media) {
    gsap.fromTo(
      media,
      { clipPath: 'inset(18% 26% 18% 26%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 90%', end: 'top 15%', scrub: true },
      },
    );
  }
  const quote = one('blockquote p', section);
  if (quote) {
    removeCopy = readableSplitCopy(quote);
    SplitText.create(quote, {
      // Words first so line breaks never happen inside a word.
      type: 'words, chars',
      aria: 'hidden',
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.chars,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.012,
            ease: 'power2.out',
            scrollTrigger: { trigger: quote, start: 'top 80%', toggleActions: 'play none none none' },
          },
        );
      },
    });
  }
  return removeCopy;
}

/** Coaching: vertical mask reveal of the photo. */
export function coaching(): void {
  const photo = one('.coaching .photo');
  if (!photo) return;
  const img = one('img', photo);
  const tl = gsap.timeline({ scrollTrigger: { trigger: photo, start: 'top 80%', toggleActions: 'play none none none' } });
  tl.fromTo(
    photo,
    { clipPath: 'inset(0% 0% 100% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' },
  );
  if (img) tl.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.2);
}

/** Galas: spotlight following the pointer (desktop), text and upcoming block in a short stagger. */
export function galas({ desktop, finePointer }: Conditions): (() => void) | undefined {
  const section = one('.galas');
  if (!section) return;
  const grid = one('.grid', section);
  const items = all('.text, .upcoming', section);
  if (grid && items.length) {
    gsap.fromTo(
      items,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        scrollTrigger: { trigger: grid, start: 'top 85%', toggleActions: 'play none none none' },
      },
    );
  }

  const photo = one('.photo', section);
  const spot = photo ? one('.spotlight', photo) : null;
  if (!desktop || !finePointer || !photo || !spot) return;

  section.classList.add('has-spotlight');
  gsap.set(spot, { '--sx': photo.clientWidth / 2 + 'px', '--sy': photo.clientHeight * 0.4 + 'px' });
  const xTo = gsap.quickTo(spot, '--sx', { duration: 0.6, ease: 'power3.out', unit: 'px' });
  const yTo = gsap.quickTo(spot, '--sy', { duration: 0.6, ease: 'power3.out', unit: 'px' });
  const onMove = (e: PointerEvent) => {
    const r = photo.getBoundingClientRect();
    xTo(e.clientX - r.left);
    yTo(e.clientY - r.top);
  };
  photo.addEventListener('pointermove', onMove);
  return () => {
    photo.removeEventListener('pointermove', onMove);
    section.classList.remove('has-spotlight');
  };
}

/** Project: the container is drawn line by line (DrawSVG), text follows in a short stagger. */
export function project(): void {
  const section = one('.project');
  if (!section) return;
  const drawing = one<SVGSVGElement>('.drawing', section);
  if (drawing) {
    gsap.fromTo(
      all<SVGElement>('.draw', drawing),
      { drawSVG: '0%' },
      {
        drawSVG: '100%',
        duration: 1.4,
        stagger: 0.025,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: drawing, start: 'top 75%', toggleActions: 'play none none none' },
      },
    );
  }
  const items = all('.text > *', section).filter((el) => !el.hasAttribute('data-band'));
  if (items.length) {
    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none none' },
      },
    );
  }
}
