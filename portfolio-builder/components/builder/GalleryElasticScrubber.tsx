'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ElasticSlider from '@/components/core/ElasticSlider';

// Elastic scrubber gallery (optional Interactive Effect). The photos show one at a time as a
// single large stage with a springy slider rail underneath: dragging the rail scrubs through
// the photos, the track stretches elastically when pulled past an end and wobbles back with a
// spring, the bubble shows the position, and clicking the photo opens it full screen in the
// lightbox. The rail is focusable and speaks slider to screen readers (arrows, Home, End).

export interface ElasticScrubberItem { id: string; url: string; caption?: string }

// Content signature so the photo array stays referentially stable across the parent's renders.
const signatureOf = (items: ElasticScrubberItem[]) =>
  items.map(item => `${item.url}\u0000${item.caption ?? ''}`).join('\u0001');

export function GalleryElasticScrubber({ items, onOpen }: {
  items: ElasticScrubberItem[];
  onOpen: (item: ElasticScrubberItem) => void;
}) {
  const signature = signatureOf(items);
  const photos = useMemo<ElasticScrubberItem[]>(
    () => signature.split('\u0001').map(entry => {
      const [url, caption] = entry.split('\u0000');
      return { id: url, url, caption: caption || undefined };
    }),
    [signature]
  );

  const count = photos.length;
  const [index, setIndex] = useState(0);

  if (count === 0) return null;
  // Clamped at render, so removing photos while scrubbed to the end stays in range.
  const current = Math.min(index, count - 1);
  const active = photos[current];

  return (
    <div className="gallery-elastic-scrubber w-full flex flex-col items-center gap-6 py-2">
      <button
        type="button"
        onClick={() => onOpen(active)}
        aria-label="Open photo full screen"
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl cursor-zoom-in"
        style={{ aspectRatio: '16 / 9', background: '#0b0e14' }}
      >
        {photos.map((photo, i) => (
          <div
            key={photo.url}
            role="img"
            aria-label={photo.caption || 'Gallery photo'}
            className="absolute inset-0 transition-opacity duration-300 ease-out"
            style={{
              opacity: i === current ? 1 : 0,
              backgroundImage: `url("${photo.url}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        ))}
        {active.caption && (
          <span
            className="absolute bottom-0 left-0 right-0 px-4 py-3 text-left text-sm text-white/90"
            style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.55))' }}
          >
            {active.caption}
          </span>
        )}
      </button>
      <ElasticSlider
        ariaLabel="Gallery photo scrubber"
        startingValue={0}
        maxValue={Math.max(0, count - 1)}
        value={current}
        onChange={v => setIndex(Math.round(v))}
        isStepped
        stepSize={1}
        thumb
        valuePosition="bubble"
        formatValue={v => `${Math.round(v) + 1} / ${count}`}
        leftIcon={<ChevronLeft className="w-5 h-5" />}
        rightIcon={<ChevronRight className="w-5 h-5" />}
        thickness={8}
        activeThickness={16}
        restOpacity={0.75}
        maxStretch={44}
        bounce={0.5}
        style={{ width: 'min(100%, 26rem)' }}
      />
    </div>
  );
}