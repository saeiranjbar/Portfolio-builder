'use client';

import React from 'react';
import TiltedCard from '@/components/core/TiltedCard';
import { GalleryTileCaption } from './GalleryTileCaption';

// Tilted card gallery (optional Interactive Effect). Every photo is a card that tilts toward the
// cursor with parallax, a moving glare and a caption tag that swings after the pointer. Each card
// rises and settles into place the first time the gallery scrolls into view, staggered across the
// row. Clicking a card (or pressing Enter on it) opens the photo full screen.

export interface TiltedGalleryItem { id: string; url: string; caption?: string; description?: string; showDescription?: boolean }

export function GalleryTiltedCards({ items, columns, onOpen, showDescriptions }: {
  items: TiltedGalleryItem[];
  columns: number;
  onOpen: (item: TiltedGalleryItem) => void;
  showDescriptions?: boolean | ((item: TiltedGalleryItem) => boolean);
}) {
  // Per-photo override possible: showDescriptions may be a plain flag or a per-item predicate.
  const showFor = (item: TiltedGalleryItem) => typeof showDescriptions === 'function' ? showDescriptions(item) : !!showDescriptions;

  if (items.length === 0) return null;

  return (
    <div
      className="gallery-tilted-cards grid w-full gap-10"
      style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}
    >
      {items.map((item, index) => (
        <div key={item.id} className="flex w-full flex-col items-center gap-3">
          <TiltedCard
            imageSrc={item.url}
            altText={item.caption || 'Gallery photo'}
            captionText={item.caption || ''}
            containerWidth="100%"
            containerHeight="320px"
            imageWidth="100%"
            imageHeight="320px"
            rotateAmplitude={12}
            scaleOnHover={1.04}
            glare={0.55}
            shadow={0.5}
            intro
            introDelay={index * 120}
            onClick={() => onOpen(item)}
          />
          {showFor(item) && <GalleryTileCaption img={item} />}
        </div>
      ))}
    </div>
  );
}