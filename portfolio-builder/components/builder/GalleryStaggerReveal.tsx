'use client';

import React from 'react';
import { animate, stagger } from 'motion';
import { OptimizedImage } from './OptimizedImage';
import { GalleryTileCaptionHover } from './GalleryTileCaption';

// Stagger reveal gallery (optional Interactive Effect). Every photo starts hidden and then pops in
// (scale 0 to 1 with a springy bounce), one after another in a random order. The sequence starts the
// first time the gallery scrolls into view and plays once. A click on a photo opens it full screen.

export interface StaggerRevealItem { id: string; url: string; caption?: string; description?: string; showDescription?: boolean }

export function GalleryStaggerReveal({ items, columns, onOpen, showDescriptions }: {
  items: StaggerRevealItem[];
  columns: number;
  onOpen: (item: StaggerRevealItem) => void;
  showDescriptions?: boolean | ((item: StaggerRevealItem) => boolean);
}) {
  const gridRef = React.useRef<HTMLDivElement>(null);
  const played = React.useRef(false);

  React.useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cells = Array.from(grid.querySelectorAll<HTMLElement>('[data-stagger-cell]'));
    if (cells.length === 0) return;

    const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (played.current) {
      // Photos added after the reveal: pop them in on their own (they are still hidden).
      const fresh = cells.filter((cell) => cell.style.opacity === '0');
      if (fresh.length === 0) return;
      if (reduceMotion) fresh.forEach((cell) => { cell.style.opacity = '1'; });
      else animate(fresh, { opacity: [0, 1], scale: [0, 1] }, { type: 'spring', bounce: 0.4 });
      return;
    }
    const play = () => {
      if (played.current) return;
      played.current = true;
      if (reduceMotion) {
        cells.forEach((cell) => { cell.style.opacity = '1'; });
        return;
      }
      animate(cells, { opacity: [0, 1], scale: [0, 1] }, {
        type: 'spring',
        bounce: 0.4,
        delay: stagger(0.12, { from: 'random' }),
      });
    };

    if (typeof IntersectionObserver === 'undefined') { play(); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      play();
    }, { threshold: 0 }); // any visible part starts it: a tall gallery can never reach a 20% ratio
    observer.observe(grid);
    return () => observer.disconnect();
  }, [items.length]);

  if (items.length === 0) return null;

  // Per-photo override possible: showDescriptions may be a plain flag or a per-item predicate.
  const showFor = (item: StaggerRevealItem) => typeof showDescriptions === 'function' ? showDescriptions(item) : !!showDescriptions;

  return (
    <div
      ref={gridRef}
      className="grid w-full gap-4"
      style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        // Hidden until the reveal plays; the animation sets the inline opacity itself.
        <div key={item.id} data-stagger-cell="" style={{ opacity: 0 }}>
          <button
            type="button"
            aria-label={item.caption || 'Open photo'}
            onClick={() => onOpen(item)}
            className="group relative block aspect-square w-full overflow-hidden rounded-lg bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <OptimizedImage src={item.url} alt={item.caption || ''} className="block h-full w-full object-cover" />
            <GalleryTileCaptionHover img={item} showDescription={showFor(item)} />
          </button>
        </div>
      ))}
    </div>
  );
}
