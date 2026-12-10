'use client';

import React from 'react';
import { AnimatePresence, motion, type Transition, type Variants } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';
import { GalleryTileCaptionHover } from './GalleryTileCaption';

// Slideshow gallery (optional Interactive Effect). One photo at a time, starting with the first.
// Next slides the new photo in from the right and the old one out to the left; Previous does the
// reverse. Horizontal swipe, trackpad scroll and the Arrow Left/Right keys all navigate, and the
// show wraps around at either end. A click on the photo opens it full screen.

export interface SlideshowItem { id: string; url: string; caption?: string; description?: string; showDescription?: boolean }

const SLIDE: Transition = { type: 'spring', visualDuration: 0.3, bounce: 0.2 };
const WHEEL_LOCK_MS = 600;

// `custom` is the direction: 1 for next, -1 for previous.
const variants: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 1 }),
  center: { x: '0%', opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
};

export function GallerySlideshow({ items, onOpen, showDescriptions }: { items: SlideshowItem[]; onOpen: (item: SlideshowItem) => void; showDescriptions?: boolean | ((item: SlideshowItem) => boolean) }) {
  const [index, setIndex] = React.useState(0);
  // Per-photo override possible: showDescriptions may be a plain flag or a per-item predicate.
  const showFor = (item: SlideshowItem) => typeof showDescriptions === 'function' ? showDescriptions(item) : !!showDescriptions;
  const [direction, setDirection] = React.useState(1);
  const count = items.length;
  const stageRef = React.useRef<HTMLDivElement>(null);
  const touchStartX = React.useRef<number | null>(null);
  const swipedRef = React.useRef(false);
  const wheelLock = React.useRef(0);
  const goRef = React.useRef<(dir: 1 | -1) => void>(() => {});

  const active = Math.min(index, count - 1);
  const current = items[active];
  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((prev) => (((Math.min(prev, count - 1) + dir) % count) + count) % count);
  };
  goRef.current = go;

  // Horizontal scroll / trackpad swipe over the photo slides to the next/previous photo.
  // Registered natively so preventDefault works (React's onWheel is passive) and locked
  // briefly so one gesture moves exactly one photo; vertical page scrolling stays untouched.
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) < 8 || Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = Date.now();
      if (now < wheelLock.current) return;
      wheelLock.current = now + WHEEL_LOCK_MS;
      goRef.current(event.deltaX > 0 ? 1 : -1);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  if (count === 0) return null;

  const navClass = 'z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-900/70 text-white transition-colors hover:bg-gray-900';

  return (
    <div
      className="flex w-full flex-col items-center gap-3 outline-none"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Photo slideshow — slide horizontally between photos"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
      }}
    >
      <div
        ref={stageRef}
        className="group relative w-full touch-pan-x overflow-hidden rounded-lg bg-gray-100"
        style={{ height: 'min(80vh, 640px)' }}
        onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; swipedRef.current = false; }}
        onTouchEnd={(event) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          const end = event.changedTouches[0]?.clientX;
          if (start == null || end == null) return;
          const dx = end - start;
          if (dx <= -45) { swipedRef.current = true; go(1); }
          else if (dx >= 45) { swipedRef.current = true; go(-1); }
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={SLIDE}
            className="absolute inset-0 cursor-pointer"
            onClick={() => { if (swipedRef.current) { swipedRef.current = false; return; } onOpen(current); }}
          >
            <OptimizedImage
              src={current.url}
              alt={current.caption || `Photo ${index + 1}`}
              className="block h-full w-full object-contain"
            />
          </motion.div>
        </AnimatePresence>
        <button type="button" aria-label="Previous" className={`${navClass} absolute left-3 top-1/2 -translate-y-1/2`} onClick={() => go(-1)}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" aria-label="Next" className={`${navClass} absolute right-3 top-1/2 -translate-y-1/2`} onClick={() => go(1)}>
          <ChevronRight className="h-6 w-6" />
        </button>
        <GalleryTileCaptionHover img={current} showDescription={showFor(current)} />
      </div>
      <span className="text-center text-sm text-gray-500">{active + 1} / {count}</span>
    </div>
  );
}
