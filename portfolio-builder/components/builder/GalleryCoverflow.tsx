'use client';

import React from 'react';
import { motion, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';
import { Carousel, useTickerItem } from './ticker-carousel';
import { GalleryTileCaptionHover } from './GalleryTileCaption';

// Coverflow gallery (optional Interactive Effect). The photo in the middle is full size; the others
// turn away and shrink towards either side. The row loops: after the last photo comes the first.
// Navigation: arrow keys, the buttons, a click on a side photo, or press and hold. Holding the left
// half of the gallery steps back and holding the right half steps forward, repeatedly.
// A click on the centred photo opens it full screen; in the viewer the visitor swipes, scrolls
// or uses the arrow keys to glide horizontally to the neighbouring photo.

export interface CoverflowItem { id: string; url: string; caption?: string; description?: string; showDescription?: boolean }

const HOLD_DELAY_MS = 250;  // press longer than this and it counts as a hold, not a click
const HOLD_REPEAT_MS = 600; // time between steps while held

function CoverflowTile({ item, index, showDescription, onSelect, onOpen }: {
  item: CoverflowItem;
  index: number;
  showDescription: boolean;
  onSelect: (index: number) => void;
  onOpen: (item: CoverflowItem) => void;
}) {
  const { offset, props } = useTickerItem();

  const { rotateY, scale } = useTransform(offset, [-200, 0, 200], {
    rotateY: [20, 0, -20],
    scale: [0.7, 1, 0.7],
  });
  const x = useTransform(offset, [-800, -200, 200, 800], ['100%', '0%', '0%', '-100%']);
  const zIndex = useTransform(offset, (value) => Math.max(0, Math.round(1000 - Math.abs(value))));

  return (
    <motion.li
      {...props}
      style={{ ...props.style, zIndex }}
      className="w-[min(60vw,300px)] cursor-pointer"
      onClick={() => (Math.abs(offset.get()) < 40 ? onOpen(item) : onSelect(index))}
    >
      <div className="flex h-full items-center justify-center">
        <motion.div style={{ transformPerspective: 500, x, rotateY, scale }} className="group relative aspect-square w-full">
          <OptimizedImage
            src={item.url}
            alt={item.caption || `Gallery photo ${index + 1}`}
            className="block h-full w-full rounded-xl object-cover shadow-2xl"
          />
          <GalleryTileCaptionHover img={item} showDescription={showDescription} />
        </motion.div>
      </div>
    </motion.li>
  );
}

export function GalleryCoverflow({ items, onOpen, showDescriptions }: { items: CoverflowItem[]; onOpen: (item: CoverflowItem) => void; showDescriptions?: boolean | ((item: CoverflowItem) => boolean) }) {
  const [index, setIndex] = React.useState(0);
  const count = items.length;
  const active = count ? Math.min(index, count - 1) : 0;

  // Moves by `dir` (1 or -1) and wraps around at either end.
  const shift = (dir: 1 | -1) => setIndex((prev) => (((Math.min(prev, count - 1) + dir) % count) + count) % count);
  const select = (i: number) => setIndex(i);

  // Press and hold. A short press is a normal click; a longer one starts stepping.
  const holdTimer = React.useRef<number | undefined>(undefined);
  const holdRepeat = React.useRef<number | undefined>(undefined);
  // Set once a hold has stepped the gallery, so the click that ends the hold does nothing.
  const suppressClick = React.useRef(false);

  const stopHold = () => {
    window.clearTimeout(holdTimer.current);
    window.clearInterval(holdRepeat.current);
    holdTimer.current = undefined;
    holdRepeat.current = undefined;
  };
  React.useEffect(() => stopHold, []);

  if (count === 0) return null;

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dir: 1 | -1 = event.clientX < rect.left + rect.width / 2 ? -1 : 1;
    stopHold();
    holdTimer.current = window.setTimeout(() => {
      suppressClick.current = true;
      shift(dir);
      holdRepeat.current = window.setInterval(() => shift(dir), HOLD_REPEAT_MS);
    }, HOLD_DELAY_MS);
  };

  const onPointerEnd = () => {
    const wasHolding = suppressClick.current;
    stopHold();
    if (wasHolding) window.setTimeout(() => { suppressClick.current = false; }, 0);
  };

  const navClass = 'absolute top-1/2 z-[200] -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow hover:bg-white';
  const tileOpen = (item: CoverflowItem) => { if (!suppressClick.current) onOpen(item); };
  const tileSelect = (i: number) => { if (!suppressClick.current) select(i); };

  // Per-photo override possible: showDescriptions may be a plain flag or a per-item predicate.
  const showFor = (item: CoverflowItem) => typeof showDescriptions === 'function' ? showDescriptions(item) : !!showDescriptions;

  return (
    <div
      className="relative w-full select-none outline-none"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Photo gallery"
      style={{ touchAction: 'pan-y' }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerEnd}
      onPointerLeave={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); shift(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); shift(-1); }
      }}
    >
      <Carousel
        className="relative mx-auto h-[min(72vw,340px)] w-[80%]"
        // Photos fade out towards the left and right edges.
        style={{
          maskImage: 'linear-gradient(to right, transparent 10%, black 25%, black 75%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 10%, black 25%, black 75%, transparent 90%)',
        }}
        items={items.map((item, i) => (
          <CoverflowTile key={item.id} item={item} index={i} showDescription={showFor(item)} onSelect={tileSelect} onOpen={tileOpen} />
        ))}
        overflow
        gap={40}
        itemSize="manual"
        index={active}
        loop
      />
      <button type="button" aria-label="Previous photo" className={`${navClass} left-2`} onClick={() => shift(-1)}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label="Next photo" className={`${navClass} right-2`} onClick={() => shift(1)}>
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            tabIndex={-1}
            onClick={() => select(i)}
            className={`h-1.5 rounded-full transition-all ${i === active ? 'w-5 bg-gray-700' : 'w-1.5 bg-gray-300'}`}
            aria-label={`Show photo ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
