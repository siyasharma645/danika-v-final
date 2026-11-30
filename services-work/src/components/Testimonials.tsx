'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Star } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';

function Stars() {
  return (
    <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden />)}
    </span>
  );
}

/** Small multicolour Google "G" (decorative; the visible "Google review" text names the source). */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4 flex-none" aria-hidden focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

type Review = (typeof reviews)[number];

/** One review card. Wording is rendered exactly as stored in src/data/reviews.ts. */
function ReviewCard({ review, label, clone }: { review: Review; label: string; clone?: boolean }) {
  return (
    <div className="rv-slide" role={clone ? undefined : 'group'} aria-roledescription={clone ? undefined : 'slide'} aria-label={clone ? undefined : label} aria-hidden={clone || undefined} data-clone={clone || undefined}>
      <figure className="rv-figure">
        <div className="flex items-center justify-between gap-3">
          <Stars />
          <time className="text-xs font-medium text-fg-soft">{review.date}</time>
        </div>
        <strong className="mt-3.5 block font-heading text-[1.0625rem] leading-snug text-primary-dark">{review.job}</strong>
        <blockquote className="mt-2 flex-1 text-[0.9375rem] leading-[1.65] text-fg">&ldquo;{review.text}&rdquo;</blockquote>
        <figcaption className="mt-4 flex min-w-0 items-center gap-2 border-t border-line pt-3.5 text-xs text-fg-soft">
          <GoogleG />
          <cite className="truncate text-sm font-semibold not-italic text-fg">{review.reviewer}</cite>
          <span aria-hidden className="flex-none">&middot;</span>
          <span className="flex-none">Google review</span>
        </figcaption>
      </figure>
    </div>
  );
}

const N = reviews.length;
const CLONES = 3;      // the most cards ever on screen (desktop). Repeating the first three after the last makes the wrap-around invisible.
const HOLD_MS = 4800;  // time between steps; the move itself takes MOVE_MS, so each position rests for ~4.2s
const MOVE_MS = 560;

/**
 * Step-by-step review carousel (layout in "Testimonials carousel" in globals.css).
 *  - One card per step, always. `index` is the number of cards the track has moved; the track is translated by index * (card + gap), so the
 *    movement can never be anything but whole cards. Card width comes from CSS (1 / 2 / 3 cards per view, gaps included), so there are no
 *    pixel measurements and nothing to overflow or clip at any width.
 *  - Seamless loop: the first three reviews are repeated after the last. Stepping to index N shows exactly what index 0 shows, so once that move finishes the
 *    track snaps back to 0 with the transition switched off (nothing visibly changes), and the next step animates normally from there.
 *  - Autoplay holds while a mouse is over it, while keyboard focus is inside it, while it is off screen and after a manual dot click (the timer restarts).
 *  - Reduced motion: no autoplay, no sliding, no clones; CSS turns the track into a plain grid showing every review.
 *  - The dots are the only controls: small, optional, and the way to move manually on touch and keyboard.
 */
export function Testimonials() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [snap, setSnap] = useState(false);          // true = move without a transition (used only for the invisible wrap-around)
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Advance exactly one card after each rest. Re-armed on every index change, so leaving hover/focus gives a full rest before the next step.
  useEffect(() => {
    if (calm || hovered || focused || !onScreen) return;
    const t = setTimeout(() => { setSnap(false); setIndex((i) => (i >= N ? i : i + 1)); }, HOLD_MS);
    return () => clearTimeout(t);
  }, [index, calm, hovered, focused, onScreen]);

  // Landed on the repeated first cards: once the move has finished, jump back to the real first card with no transition.
  useEffect(() => {
    if (index !== N) return;
    const t = setTimeout(() => { setSnap(true); setIndex(0); }, MOVE_MS + 40);
    return () => clearTimeout(t);
  }, [index]);

  const active = index % N;
  const goTo = (k: number) => { setSnap(false); setIndex(k); };

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section overflow-x-clip bg-white">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 id="reviews-title" className="h2">What People Say About Us</h2>
          </div>
          <p className="text-sm text-fg-soft">Reviews shown exactly as posted by customers on Google.</p>
        </Reveal>

        <Reveal index={1} className="section-body">
          <div
            ref={rootRef}
            className="rv"
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true); }}
            onPointerLeave={() => setHovered(false)}
            onFocus={(e) => { if (e.target.matches(':focus-visible')) setFocused(true); }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}
          >
            <div className="rv-viewport" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
              <div
                className="rv-track"
                data-snap={snap || undefined}
                style={{ '--i': index, '--rv-move': `${MOVE_MS}ms` } as CSSProperties}
              >
                {reviews.map((r, k) => <ReviewCard key={r.job + r.date} review={r} label={`Review ${k + 1} of ${N}`} />)}
                {reviews.slice(0, CLONES).map((r) => <ReviewCard key={'c' + r.job + r.date} review={r} label="" clone />)}
              </div>
            </div>

            <div className="rv-dots" role="group" aria-label="Choose which reviews to show">
              {reviews.map((r, k) => (
                <button key={r.job + r.date} type="button" onClick={() => goTo(k)} aria-label={`Show review ${k + 1} of ${N}`} aria-current={k === active || undefined} className="rv-dot">
                  <span aria-hidden />
                </button>
              ))}
            </div>
          </div>

          <ButtonLink href="/reviews/" variant="primary" className="mt-6 w-full justify-center sm:mx-auto sm:flex sm:w-fit">Read our customer reviews</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
