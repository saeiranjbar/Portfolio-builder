'use client';

import React from 'react';

// Caption + description panel shown under a gallery photo when the section's
// "Descriptions under photos" toggle is on. Shared by the plain grids and the
// effect galleries (coverflow, slideshow, expand cards, stagger reveal).
// Text is always black; the panel itself is transparent so the surrounding
// tile/card background shows through.
export function GalleryTileCaption({ img, className }: { img: { caption?: string; description?: string }; className?: string }) {
  if (!img.caption && !img.description) return null;
  return (
    <div className={className ?? 'px-3 py-2.5 text-left'} style={{ color: '#000' }}>
      {img.caption && <p className="text-sm font-semibold leading-snug">{img.caption}</p>}
      {img.description && <p className="text-xs mt-1 leading-relaxed whitespace-pre-line">{img.description}</p>}
    </div>
  );
}

// Hover-only caption for photo tiles: the image name/description are fully
// hidden (no reserved space) until the pointer enters the tile, then a dark
// scrim panel fades in over the bottom edge of the image. The containing tile
// must be `relative` and carry the `group` class.
// `showDescription` mirrors the per-photo/section description toggle — with it
// off, only the name shows on hover.
export function GalleryTileCaptionHover({ img, showDescription = true }: { img: { caption?: string; description?: string }; showDescription?: boolean }) {
  const description = showDescription ? img.description : undefined;
  if (!img.caption && !description) return null;
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 py-2.5 text-left opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
      style={{ background: 'linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0))', color: '#fff' }}
    >
      {img.caption && <p className="text-sm font-semibold leading-snug">{img.caption}</p>}
      {description && <p className="text-xs mt-1 leading-relaxed whitespace-pre-line opacity-90">{description}</p>}
    </div>
  );
}