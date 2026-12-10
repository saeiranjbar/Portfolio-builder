'use client';

import React, { useMemo } from 'react';
import { useReducedMotion } from 'motion/react';
import FlyingPosters from '@/components/core/FlyingPosters';
import { useWebgl2 } from './useWebgl2';

// Flying posters gallery (optional Interactive Effect). The photos become a WebGL wall of
// posters that fly past the camera in an endless loop, twisting as they cross the view.
// The wall drifts slowly on its own, speeds up with the page scroll, can be dragged by hand,
// and clicking a poster opens it full screen in the lightbox. Needs WebGL2; on browsers
// without it the gallery falls back to the plain photo grid.

export interface FlyingPostersGalleryItem { id: string; url: string; caption?: string }

// A newline-free signature of the item list, used to keep the poster array referentially
// stable so the WebGL atlas only rebuilds when the photos actually change.
const signatureOf = (items: FlyingPostersGalleryItem[]) =>
  items.map(item => `${item.url}\u0000${item.caption ?? ''}`).join('\u0001');

export function GalleryFlyingPosters({ items, columns, onOpen }: {
  items: FlyingPostersGalleryItem[];
  columns: number;
  onOpen: (item: FlyingPostersGalleryItem) => void;
}) {
  const reduceMotion = useReducedMotion();
  const webgl2 = useWebgl2();

  // Derive the poster list from the content signature, never from the array identity:
  // the parent re-creates its ordered image array on every render, and a new reference
  // here would make the component reload every texture on every render.
  const signature = signatureOf(items);
  const posters = useMemo(
    () => signature.split('\u0001').map(entry => {
      const [url, caption] = entry.split('\u0000');
      return { image: url, alt: caption || 'Gallery photo' };
    }),
    [signature]
  );

  if (items.length === 0) return null;

  // No WebGL2 (old browser, blocked GPU): fall back to a plain clickable photo grid.
  if (!webgl2) {
    return (
      <div
        className="gallery-flying-posters-fallback grid w-full gap-6"
        style={{ gridTemplateColumns: `repeat(${Math.min(Math.max(1, columns), 3)}, minmax(0, 1fr))` }}
      >
        {items.map(item => (
          <button key={item.id} type="button" onClick={() => onOpen(item)} className="group block w-full overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.url} alt={item.caption || 'Gallery photo'} className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="gallery-flying-posters relative w-full overflow-hidden" style={{ height: 560 }}>
      <FlyingPosters
        items={posters}
        columns={Math.min(Math.max(1, Math.round(columns)), 4)}
        columnGap={48}
        radius={16}
        speed={reduceMotion ? 0 : 22}
        pageScroll={reduceMotion ? 0 : 1.4}
        lean={0.6}
        fade={0.3}
        shading={0.5}
        alternate
        wheel={false}
        drag
        onItemClick={(_item, index) => {
          const item = items[index % items.length];
          if (item) onOpen(item);
        }}
      />
    </div>
  );
}