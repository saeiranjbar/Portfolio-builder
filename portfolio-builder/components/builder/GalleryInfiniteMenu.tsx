'use client';

import React, { useMemo } from 'react';
import InfiniteMenu from '@/components/core/InfiniteMenu';
import { useWebgl2 } from './useWebgl2';

// Photo sphere gallery (optional Interactive Effect). The photos become a spinning sphere of
// tiles: drag it to fling it around with inertia, the tiles stretch with fast motion, and the
// tile that settles in front shows its caption beside it. Clicking the front tile (or its
// round button, or pressing Enter while the sphere is focused) opens the photo full screen in
// the lightbox. Needs WebGL2; on browsers without it the gallery falls back to a plain grid.

export interface InfiniteMenuGalleryItem { id: string; url: string; caption?: string }

// A newline-free signature of the item list, used to keep the tile array referentially
// stable so the WebGL atlas only rebuilds when the photos actually change (the component
// reloads the whole atlas whenever the items reference changes).
const signatureOf = (items: InfiniteMenuGalleryItem[]) =>
  items.map(item => `${item.url}\u0000${item.caption ?? ''}`).join('\u0001');

export function GalleryInfiniteMenu({ items, columns, onOpen }: {
  items: InfiniteMenuGalleryItem[];
  columns: number;
  onOpen: (item: InfiniteMenuGalleryItem) => void;
}) {
  const webgl2 = useWebgl2();

  const signature = signatureOf(items);
  const tiles = useMemo(
    () => signature.split('\u0001').map(entry => {
      const [url, caption] = entry.split('\u0000');
      return { image: url, title: caption || undefined };
    }),
    [signature]
  );

  if (items.length === 0) return null;

  // No WebGL2 (old browser, blocked GPU): fall back to a plain clickable photo grid.
  if (!webgl2) {
    return (
      <div
        className="gallery-infinite-menu-fallback grid w-full gap-6"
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
    <div className="gallery-infinite-menu relative w-full overflow-hidden" style={{ height: 540 }}>
      <InfiniteMenu
        items={tiles}
        count={110}
        tileSize={0.66}
        roundness={0.25}
        zoom={1.65}
        inertia={0.7}
        autoplay={4}
        grayscale={false}
        dim={0.45}
        intro
        showInfo
        theme="dark"
        onItemClick={(_item, index) => {
          const item = items[index % items.length];
          if (item) onOpen(item);
        }}
      />
    </div>
  );
}