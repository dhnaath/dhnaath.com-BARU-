import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight } from 'lucide-react';

export interface AgendaItem {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageCredit?: string;
  imageCreditUrl?: string;
}

export interface AgendaCarouselProps {
  items: AgendaItem[];
  intervalMs?: number;
  headingLabel?: string;
  featuredLabel?: string;
}

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 100 : -100 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -100 : 100 }),
};

export default function AgendaCarousel({
  items,
  intervalMs = 5000,
  headingLabel = 'On the agenda',
  featuredLabel = 'Featured:',
}: AgendaCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const safeIndex = items.length > 0 ? index % items.length : 0;

  const goNext = () => {
    if (items.length === 0) return;
    setDirection(1);
    setIndex((i) => (i + 1) % items.length);
  };

  const goPrev = () => {
    if (items.length === 0) return;
    setDirection(-1);
    setIndex((i) => (i - 1 + items.length) % items.length);
  };

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    timerRef.current = window.setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % items.length);
    }, intervalMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPaused, intervalMs, items.length]);

  const current = items[safeIndex];
  if (!current) return null;

  return (
    <section
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className="relative h-[540px] w-full overflow-hidden bg-black md:h-[680px]"
    >
      {/* Background with crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${safeIndex}-${current.image}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${current.image})` }}
          />
        </AnimatePresence>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-black/50" />

      {/* Header Controls */}
      <div className="absolute top-0 right-0 left-0 z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-8 md:px-12">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white md:text-2xl">
          {headingLabel} <span className="font-normal opacity-80">({items.length})</span>
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused(true)}
            aria-label="Pause Carousel"
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${
              isPaused
                ? 'bg-white/20 text-white'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Pause className="h-5 w-5" fill="currentColor" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused(false)}
            aria-label="Play Carousel"
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${
              !isPaused
                ? 'bg-white/20 text-white'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Play className="h-5 w-5" fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Skip Link */}
      <a
        href="#agenda-carousel-end"
        className="sr-only absolute top-24 left-6 z-50 rounded-sm bg-white px-4 py-2 text-sm font-semibold text-black focus:not-sr-only md:left-12"
      >
        Skip On the agenda
      </a>

      {/* Slide Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pt-16">
        <div className="relative mx-auto flex w-full max-w-7xl px-14 md:px-24">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.a
              key={safeIndex}
              href={current.href}
              onClick={(e) => {
                if (current.href === '#') {
                  e.preventDefault();
                  goNext();
                }
              }}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group block w-full max-w-xl cursor-pointer text-white"
            >
              <h3 className="mb-6 text-3xl leading-tight font-bold decoration-2 underline-offset-4 group-hover:underline md:text-5xl">
                {current.title}
              </h3>
              <p className="mb-10 text-lg leading-relaxed font-light text-white/90 md:text-xl">
                <span className="mr-2 font-semibold text-white">{featuredLabel}</span>
                {current.description}
              </p>
              <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-[#ffe600] uppercase transition-colors group-hover:text-yellow-300">
                <span>{current.ctaLabel || 'Discover'}</span>
                <ArrowRight className="h-5 w-5" />
              </div>
            </motion.a>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Navigate Left"
        className="absolute top-1/2 left-4 z-30 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white md:left-8"
      >
        <ChevronLeft className="h-10 w-10" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Navigate Right"
        className="absolute top-1/2 right-4 z-30 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white md:right-8"
      >
        <ChevronRight className="h-10 w-10" />
      </button>

      {/* Image Credit */}
      {current.imageCredit && (
        <div
          className="pointer-events-auto absolute bottom-6 z-30 flex w-full items-center justify-center text-center text-[12pt] text-white/60 sm:text-[13.5pt]"
          aria-label="Image Credit"
        >
          <AnimatePresence mode="wait">
            <motion.a
              key={current.imageCredit}
              href={current.imageCreditUrl || '#'}
              target={
                current.imageCreditUrl && current.imageCreditUrl !== '#'
                  ? '_blank'
                  : undefined
              }
              rel={
                current.imageCreditUrl && current.imageCreditUrl !== '#'
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={(e) => {
                if (!current.imageCreditUrl || current.imageCreditUrl === '#') {
                  e.preventDefault();
                }
              }}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {current.imageCredit}
            </motion.a>
          </AnimatePresence>
        </div>
      )}

      {/* Accessibility End Marker */}
      <div id="agenda-carousel-end" tabIndex={-1} role="region" aria-label="End of On the agenda">
        <span className="sr-only">End of On the agenda</span>
      </div>
    </section>
  );
}
