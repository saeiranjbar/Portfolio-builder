'use client';

import React, { useMemo } from 'react';
import { Maximize2 } from 'lucide-react';
import FlipCard from '@/components/core/FlipCard';

// Flip-card gallery (optional Interactive Effect). Every photo sits on the front of a card:
// clicking (or dragging, flicking, or pressing Enter) flips it over to a dark panel showing
// the caption, and a button on that panel opens the photo full screen in the lightbox.
// Works everywhere - it is CSS 3D + motion springs, and reduced motion swaps the flip for a
// plain cross-fade on its own.

export interface FlipCardsGalleryItem { id: string; url: string; caption?: string }

const CARD_HEIGHT = 320;

export function GalleryFlipCards({ items, columns, onOpen }: {
  items: FlipCardsGalleryItem[];
  columns: number;
  onOpen: (item: FlipCardsGalleryItem) => void;
}) {
  // Derive card content from a content signature so the rendered faces stay referentially
  // stable across the parent's per-render array rebuilds (cheap here, but consistent with
  // the sibling gallery wrappers).
  const signature = items.map(item => `${item.url}\u0000${item.caption ?? ''}`).join('\u0001');
  const cards = useMemo(() => signature.split('\u0001').map(entry => {
    const [url, caption] = entry.split('\u0000');
    return { url, caption };
  }), [signature]);

  if (cards.length === 0) return null;

  const cols = Math.min(Math.max(1, columns), 3);

  return (
    <div
      className="gallery-flip-cards grid w-full gap-6 justify-items-center"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {cards.map((card, index) => {
        const original = items[index % items.length];
        const title = card.caption || `Photo ${index + 1}`;
        return (
          <FlipCard
            key={`${card.url}-${index}`}
            ariaLabel={card.caption ? `Photo: ${card.caption}. Flip for details.` : `Photo ${index + 1}. Flip for details.`}
            width={320}
            height={CARD_HEIGHT}
            radius={16}
            background="#18181b"
            color="#f5f5f5"
            shadowOpacity={0.35}
            front={
              <div
                className="h-full w-full"
                style={{
                  backgroundImage: `url("${card.url}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            }
            back={
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="line-clamp-3 text-sm font-medium leading-snug text-white">{title}</p>
                <p className="text-xs text-white/50">{index + 1} of {cards.length}</p>
                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20"
                  // Keep the press on the button: the card root is a role=button and would
                  // otherwise flip (or flip back) while the lightbox opens.
                  onPointerDown={event => event.stopPropagation()}
                  onKeyDown={event => event.stopPropagation()}
                  onClick={event => {
                    event.stopPropagation();
                    if (original) onOpen(original);
                  }}
                >
                  <Maximize2 size={13} /> Open full size
                </button>
              </div>
            }
          />
        );
      })}
    </div>
  );
}