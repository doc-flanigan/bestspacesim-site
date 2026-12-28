'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const SLIDES = [
  { src: '/images/hero/hero-01.jpg', alt: 'A UEE Bengal carrier in orbit high above a planet' },
  { src: '/images/hero/hero-02.jpg', alt: 'An armored trooper overlooking a Star Citizen city skyline' },
  { src: '/images/hero/hero-03.jpg', alt: 'A spacecraft backlit by the sun on a snowy planet surface' },
  { src: '/images/hero/hero-04.jpg', alt: 'The interior of a capital-ship hangar with docked spacecraft' },
  { src: '/images/hero/hero-05.jpg', alt: 'A spacecraft in orbit above a cloud-wrapped planet' },
  { src: '/images/hero/hero-06.jpg', alt: 'A starship and ground rover on a misty frontier moon' },
  { src: '/images/hero/hero-07.jpg', alt: 'A pilot beside a ship in an orange desert dust storm' },
  { src: '/images/hero/hero-08.jpg', alt: 'A glowing blue orbital hologram inside a space station' },
  { src: '/images/hero/hero-09.jpg', alt: 'A large industrial capital ship seen up close' },
  { src: '/images/hero/hero-10.jpg', alt: 'A banded gas giant framed by a rocky canyon arch' },
  { src: '/images/hero/hero-11.jpg', alt: 'A spacecraft streaking through quantum travel' },
  { src: '/images/hero/hero-12.jpg', alt: 'A starship silhouetted against a golden sunset on a mountain ridge' },
  { src: '/images/hero/hero-13.jpg', alt: 'A Sabre fighter banking over a green planet' },
  { src: '/images/hero/hero-14.jpg', alt: 'A Hammerhead gunship patrolling above a cratered moon' },
  { src: '/images/hero/hero-15.jpg', alt: 'A formation of fighters over a lake at sunset' },
  { src: '/images/hero/hero-16.jpg', alt: 'Two bombers flying above golden sunset clouds' },
  { src: '/images/hero/hero-17.jpg', alt: 'An F8C Lightning on a landing pad in a hazy city' },
  { src: '/images/hero/hero-18.jpg', alt: 'An Idris frigate firing its railgun in a bright flash' },
];

const START = 11;

const INTERVAL_MS = 5000;

const ARROW_CLS =
  'inline-flex h-9 w-9 items-center justify-center rounded-full border border-offwhite/30 bg-deepGreen/70 text-offwhite transition hover:border-purple hover:bg-deepGreen focus:outline-none focus-visible:ring-2 focus-visible:ring-purple';

export function HeroCarousel() {
  const [index, setIndex] = useState(START);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  const step = (delta: number) =>
    setIndex((i) => (i + delta + SLIDES.length) % SLIDES.length);

  return (
    <div
      className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl border border-greenMid bg-greenMid shadow-glow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Hero images of various space simulation games"
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === START}
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="object-cover"
          />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deepGreen via-deepGreen/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deepGreen/60 via-transparent to-transparent" />

      {/* Arrows instead of one dot per slide: 18 dots with 24px tap targets
          would not fit on a phone. */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous image"
          className={ARROW_CLS}
        >
          <span aria-hidden>←</span>
        </button>
        <span className="min-w-[3.5rem] rounded-full bg-deepGreen/70 px-2 py-0.5 text-center text-xs tabular-nums text-offwhite/90">
          {index + 1} / {SLIDES.length}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next image"
          className={ARROW_CLS}
        >
          <span aria-hidden>→</span>
        </button>
      </div>
    </div>
  );
}
