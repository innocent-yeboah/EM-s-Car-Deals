'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface Slide {
  src: string;
  caption: string;
  alt: string;
}

/**
 * Five hand-picked editorial luxury car photographs (Unsplash).
 * Order shuffles on each visit so the experience always feels fresh.
 */
const SLIDES: Slide[] = [
  {
    src: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=2400&q=85',
    caption: 'Mercedes-Benz GLE 450 4MATIC',
    alt: 'Mercedes-Benz GLE on a coastal road',
  },
  {
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=85',
    caption: 'Mercedes-Benz C-Class C300',
    alt: 'Black Mercedes-Benz C-Class in studio light',
  },
  {
    src: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=2400&q=85',
    caption: 'Honda CR-V EX-L',
    alt: 'Honda CR-V Modern Steel',
  },
  {
    src: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=2400&q=85',
    caption: 'Toyota RAV4 XLE Premium',
    alt: 'Toyota RAV4 XLE Premium',
  },
  {
    src: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=2400&q=85',
    caption: 'Honda Accord Sport',
    alt: 'Honda Accord Sport in radiant red',
  },
];

const INTERVAL_MS = 5500;
const FADE_MS = 1400;

/** Fisher-Yates shuffle — guarantees no bias and consistent randomness. */
function shuffled<T>(arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function HeroSlider() {
  const [slides] = useState<Slide[]>(() => shuffled(SLIDES));
  const [active, setActive] = useState(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reducedRef.current) return;

    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Stacked slides */}
      {slides.map((slide, i) => {
        const visible = i === active;
        const burnsDir = i % 2 === 0 ? 'animate-kenburns' : 'animate-kenburns-r';
        return (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity ease-in-out"
            style={{
              opacity: visible ? 1 : 0,
              transitionDuration: `${FADE_MS}ms`,
              willChange: 'opacity',
            }}
            aria-hidden={!visible}
          >
            <div className={`absolute inset-0 ${burnsDir} motion-reduce:animate-none`}>
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        );
      })}

      {/* Light overlays — strong on the left so headline reads on solid paper,
          fading to clear on the right so the cars are the visual hero. */}
      <div className="absolute inset-0 bg-gradient-to-r from-paper-0 via-paper-0/85 to-paper-0/10" />
      <div className="absolute inset-0 bg-gradient-to-b from-paper-0/30 via-transparent to-paper-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(220,20,20,0.08),transparent_55%)]" />

      {/* Slide indicators */}
      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show vehicle ${i + 1} of ${slides.length}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active
                ? 'w-10 bg-brand-500 shadow-brand-sm'
                : 'w-2.5 bg-ink-300 hover:bg-ink-500'
            }`}
          />
        ))}
      </div>

      {/* Live caption — bottom-right card */}
      <div className="pointer-events-none absolute bottom-7 right-6 z-10 hidden items-center gap-3 rounded-full border border-ink-200 bg-paper-0/95 px-4 py-2.5 shadow-card backdrop-blur md:flex">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-500" />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-500">
          Now showing
        </span>
        <span
          key={active}
          className="text-xs font-bold text-ink-900 animate-fade-in"
        >
          {slides[active].caption}
        </span>
      </div>
    </div>
  );
}
