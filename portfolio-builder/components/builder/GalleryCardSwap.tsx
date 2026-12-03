'use client';

import React, { useMemo } from 'react';
import { useReducedMotion } from 'motion/react';
import CardSwap from '@/components/core/CardSwap';

// Card swap gallery (optional Interactive Effect). The photos become a physical 3D deck:
// the front card can be dragged or flung away, clicking a card behind fans the stack to it,
// and the deck deals itself on a timer (paused while hovered). The stack scales itself down
// to fit narrower columns. Clicking any card opens the photo full screen in the lightbox.

export interface CardSwapGalleryItem { id: string; url: string; caption?: string }

// Content signature so the item array stays referentially stable across the parent's renders.
const signatureOf = (items: CardSwapGalleryItem[]) =>
  items.map(item => `${item.url}\u0000${item.caption ?? ''}`).join('\u0001');

export function GalleryCardSwap({ items, onOpen }: {
  items: CardSwapGalleryItem[];
  onOpen: (item: CardSwapGalleryItem) => void;
}) {
  const reduceMotion = useReducedMotion();

  // Derive the deck from the content signature, never from the array identity, so the
  // deck is not rebuilt (and the intro does not replay) on every parent render.
  const signature = signatureOf(items);
  const cards = useMemo(
    () => signature.split('\u0001').map(entry => {
      const [url, caption] = entry.split('\u0000');
      return { title: caption || undefined, image: url, alt: caption || 'Gallery photo' };
    }),
    [signature]
  );

  if (items.length === 0) return null;

  return (
    <div className="gallery-card-swap w-full" style={{ height: 520 }}>
      <CardSwap
        items={cards}
        width={420}
        height={310}
        visibleCards={Math.min(4, items.length)}
        delay={5000}
        autoplay={!reduceMotion}
        pauseOnHover
        draggable
        theme="dark"
        onCardClick={index => {
          const item = items[index % items.length];
          if (item) onOpen(item);
        }}
      />
    </div>
  );
}