'use client';

import React from 'react';
import { animate } from 'motion';
import { usePortfolioStore } from '@/lib/store';

// Like bar under a gallery tile or project photo, shown when the Double-Tap Heart effect is on.
// A double tap on the photo likes it (dispatched as `pb-double-tap` by double-tap-heart.ts).
// The count is the owner's starting number plus this visitor's like. The site has no shared
// database, so other visitors' likes are never counted.

const HEART_PATH =
  'M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z';
const RED = '#ff3b5c';
const INK = '#18222e';
const ui = { type: 'spring', stiffness: 305, damping: 33 } as const;
const lively = { type: 'spring', stiffness: 622, damping: 17 } as const;

export function PhotoLikeBar() {
  const motion = usePortfolioStore((s) => s.portfolio.motion);
  const enabled = motion?.enabled !== false && motion?.doubleTapHeart === true;
  const base = motion?.doubleTapLikeBase ?? 0;

  const [liked, setLiked] = React.useState(false);
  const barRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const pathRef = React.useRef<SVGPathElement>(null);
  const numberRef = React.useRef<HTMLSpanElement>(null);
  const changed = React.useRef(false);

  // Double tap on the photo likes it
  React.useEffect(() => {
    if (!enabled) return;
    const tile = barRef.current?.closest('[data-double-tap]');
    if (!tile) return;
    const onDoubleTap = () => setLiked(true);
    tile.addEventListener('pb-double-tap', onDoubleTap);
    return () => tile.removeEventListener('pb-double-tap', onDoubleTap);
  }, [enabled]);

  // Animate heart fill and count roll after a like changes (not on first render)
  React.useEffect(() => {
    if (!changed.current) {
      changed.current = true;
      return;
    }
    if (pathRef.current) {
      animate(pathRef.current, { fill: liked ? RED : 'rgba(255, 59, 92, 0)', stroke: liked ? RED : INK }, { duration: 0.2 });
    }
    // Springs only take two keyframes, so the pop is up then back down
    if (liked && buttonRef.current) {
      const button = buttonRef.current;
      animate(button, { scale: 1.35 }, lively).then(() => animate(button, { scale: 1 }, lively));
    }
    if (numberRef.current) {
      const direction = liked ? 1 : -1;
      animate(
        numberRef.current,
        { y: [10 * direction, 0], opacity: [0, 1], filter: ['blur(4px)', 'blur(0px)'] },
        ui,
      );
    }
  }, [liked]);

  if (!enabled) return null;

  const count = base + (liked ? 1 : 0);

  return (
    <div
      ref={barRef}
      data-like-bar
      className="flex items-center gap-2 px-2 py-2 text-sm bg-white"
      style={{ color: INK }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={liked ? 'Unlike' : 'Like'}
        aria-pressed={liked}
        onClick={(e) => {
          e.stopPropagation();
          setLiked((v) => !v);
        }}
        className="-m-1 w-9 h-9 flex items-center justify-center rounded-full bg-transparent border-0 p-0 cursor-pointer"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path
            ref={pathRef}
            d={HEART_PATH}
            strokeWidth={1.75}
            strokeLinejoin="round"
            style={{ fill: liked ? RED : 'rgba(255, 59, 92, 0)', stroke: liked ? RED : INK }}
          />
        </svg>
      </button>
      <span className="font-semibold tabular-nums overflow-hidden inline-block" style={{ minWidth: '2.2em' }}>
        <span ref={numberRef} className="inline-block">{count.toLocaleString()}</span>
      </span>
      <span className="text-gray-500">{count === 1 ? 'like' : 'likes'}</span>
      <span className="ml-auto text-xs text-gray-400 whitespace-nowrap hidden @[320px]:inline">Double tap the photo</span>
    </div>
  );
}
