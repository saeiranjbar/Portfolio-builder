'use client';

import React from 'react';
import { OptimizedImage } from './OptimizedImage';
import { GalleryTileCaptionHover } from './GalleryTileCaption';

// Full-Screen Photo Browse deck: replaces the photo grid when the section's
// "Full-screen browsing" toggle is on. The first photo fills the deck and the
// CSS scroll-snap container (focusable, so arrow keys work too) glides
// vertically from one photo to the next on wheel, touch swipe or keystrokes.
// A click on a photo still opens the full-size lightbox.

export interface VerticalDeckItem { id: string; url: string; caption?: string; description?: string; showDescription?: boolean }

export function GalleryVerticalDeck({ items, onOpen, showDescriptions }: {
  items: VerticalDeckItem[];
  onOpen: (item: VerticalDeckItem) => void;
  showDescriptions?: boolean | ((item: VerticalDeckItem) => boolean);
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(0);

  // Per-photo override possible: showDescriptions may be a plain flag or a per-item predicate.
  const showFor = (item: VerticalDeckItem) => typeof showDescriptions === 'function' ? showDescriptions(item) : !!showDescriptions;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientHeight === 0) return;
    setActive(Math.min(items.length - 1, Math.max(0, Math.round(el.scrollTop / el.clientHeight))));
  };

  // Photos removed while the deck is scrolled down: pull the view back to the top.
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el && el.scrollTop > el.clientHeight * Math.max(0, items.length - 1)) {
      el.scrollTop = 0;
      setActive(0);
    }
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-gray-100" style={{ height: 'min(80vh, 640px)' }}>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Photo gallery — scroll or swipe vertically to browse"
        className="h-full w-full snap-y snap-mandatory overflow-y-auto overscroll-contain outline-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {items.map((item) => (
          <div key={item.id} className="flex h-full w-full snap-start flex-col">
            <button
              type="button"
              onClick={() => onOpen(item)}
              aria-label={item.caption || 'Open photo'}
              className="group relative block min-h-0 w-full flex-1 cursor-pointer overflow-hidden focus:outline-none"
            >
              <OptimizedImage src={item.url} alt={item.caption || ''} className="block h-full w-full object-contain" />
              <GalleryTileCaptionHover img={item} showDescription={showFor(item)} />
            </button>
          </div>
        ))}
      </div>
      {/* vertical progress dots */}
      <div className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5" aria-hidden="true">
        {items.map((item, i) => (
          <span key={item.id} className={`w-1.5 rounded-full transition-all ${i === active ? 'h-5 bg-white' : 'h-1.5 bg-white/50'}`} />
        ))}
      </div>
      <div className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white">
        {active + 1} / {items.length} — scroll to browse
      </div>
    </div>
  );
}