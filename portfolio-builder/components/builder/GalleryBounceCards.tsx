'use client';

import React, { useMemo } from 'react';
import BounceCards from '@/components/core/BounceCards';

// Bouncing card fan gallery (optional Interactive Effect). The photos become a loose pile of
// tilted cards that pop in one after another with a springy overshoot. Hovering (or tabbing to)
// a card straightens it, lifts it to the front and pushes the neighbors aside; clicking opens
// the photo full screen in the lightbox. Pure DOM + requestAnimationFrame physics, so it works
// everywhere - no WebGL needed. The fan shows up to eight photos, most recent first.

export interface BounceCardsGalleryItem { id: string; url: string; caption?: string }

const MAX_CARDS = 8;

export function GalleryBounceCards({ items, onOpen }: {
  items: BounceCardsGalleryItem[];
  onOpen: (item: BounceCardsGalleryItem) => void;
}) {
  // Derive the card list from the content signature, never from the array identity, so the
  // vendored component's per-render props stay referentially cheap and stable.
  const signature = items.map(item => `${item.url}\u0000${item.caption ?? ''}`).join('\u0001');
  const shown = useMemo(() => signature.split('\u0001').slice(0, MAX_CARDS).map(entry => {
    const [url, caption] = entry.split('\u0000');
    return { url, caption };
  }), [signature]);

  if (shown.length === 0) return null;

  // Size the fan around the card count so it fits the preview column on both sides.
  const n = shown.length;
  const cardSize = n > 5 ? 150 : 168;
  const spread = Math.round(cardSize * 0.46);
  const width = Math.min(720, cardSize + spread * (n - 1) + 190);

  return (
    <div className="gallery-bounce-cards flex w-full justify-center overflow-hidden py-4" style={{ maxWidth: 760, margin: '0 auto' }}>
      <BounceCards
        images={shown.map(item => ({ src: item.url, alt: item.caption || 'Gallery photo' }))}
        containerWidth={width}
        containerHeight={Math.round(cardSize * 1.9)}
        cardSize={cardSize}
        spread={spread}
        rotation={11}
        arc={14}
        pushDistance={Math.round(cardSize * 0.85)}
        hoverScale={1.08}
        bounciness={0.65}
        animationDelay={0.35}
        animationStagger={0.07}
        borderWidth={4}
        radius={18}
        shadow
        enableHover
        onCardClick={index => {
          const item = shown[index % shown.length];
          if (item) onOpen({ id: item.url, url: item.url, caption: item.caption || undefined });
        }}
      />
    </div>
  );
}