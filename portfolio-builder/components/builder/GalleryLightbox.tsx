'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { animate, cancelFrame, frame } from 'motion';
import Lenis from 'lenis';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';

export interface LightboxItem { url: string; caption?: string }

// Browse mode: the photos sit in one stack that Lenis scrolls smoothly. With axis="horizontal"
// (used when the viewer is opened from the Coverflow gallery) the photos sit side by side and
// glide left/right; otherwise they stack vertically and glide up/down.
// The photo in view drives the counter and caption; keys and arrows glide to a neighbour.
function BrowseStack({ items, index, onIndexChange, axis }: { items: LightboxItem[]; index: number; onIndexChange: (i: number) => void; axis: 'vertical' | 'horizontal' }) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const lenisRef = React.useRef<Lenis | null>(null);
  const onChangeRef = React.useRef(onIndexChange);
  onChangeRef.current = onIndexChange;
  const count = items.length;

  // Lenis is created once per open viewer and driven by motion's frame loop.
  React.useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;
    const lenis = new Lenis({ wrapper, content, autoRaf: false, duration: 1, orientation: axis });
    lenisRef.current = lenis;
    const tick = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.setup(tick, true);
    const unsubscribe = lenis.on('scroll', (instance) => {
      const extent = (axis === 'horizontal' ? wrapper.clientWidth : wrapper.clientHeight) || 1;
      const next = Math.min(count - 1, Math.max(0, Math.round(instance.scroll / extent)));
      onChangeRef.current(next);
    });
    return () => {
      unsubscribe();
      cancelFrame(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [count, axis]);

  // Keys and arrows change `index` from outside: glide there unless the scroll already shows it.
  // The first position (the photo that was clicked) is set without animation.
  const firstPosition = React.useRef(true);
  React.useEffect(() => {
    const lenis = lenisRef.current;
    const wrapper = wrapperRef.current;
    if (!lenis || !wrapper) return;
    const immediate = firstPosition.current;
    firstPosition.current = false;
    const extent = (axis === 'horizontal' ? wrapper.clientWidth : wrapper.clientHeight) || 1;
    if (Math.round(lenis.scroll / extent) === index) return;
    lenis.scrollTo(index * extent, { duration: 0.9, immediate });
  }, [index, axis]);

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-hidden">
      {axis === 'horizontal' ? (
        <div ref={contentRef} className="relative flex h-full" style={{ width: `${count * 100}%` }}>
          {items.map((item, i) => (
            <div key={item.url} className="flex h-full shrink-0 items-center justify-center px-4 py-8 md:px-12 md:py-12" style={{ width: `${100 / count}%` }}>
              <OptimizedImage src={item.url} alt={item.caption || `Gallery photo ${i + 1}`}
                className="block h-full w-full object-contain" />
            </div>
          ))}
        </div>
      ) : (
        <div ref={contentRef} className="relative w-full" style={{ height: `${count * 100}%` }}>
          {items.map((item, i) => (
            <div key={item.url} className="flex w-full items-center justify-center px-4 py-8 md:px-12 md:py-12" style={{ height: `${100 / count}%` }}>
              <OptimizedImage src={item.url} alt={item.caption || `Gallery photo ${i + 1}`}
                className="block h-full w-full object-contain" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Full-size image viewer. When a caption is given it sits underneath the photo,
// so the full image and its description are read together.
// With `items` and `onNavigate` (the browse option), photos scroll smoothly from one to
// the next, and the arrow keys and on-screen arrows move to the neighbouring photo.
export function GalleryLightbox({ src, onClose, caption, items, onNavigate, axis = 'vertical' }: {
  src: string | null;
  onClose: () => void;
  caption?: string;
  items?: LightboxItem[];
  onNavigate?: (item: LightboxItem) => void;
  axis?: 'vertical' | 'horizontal';
}) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const lastDir = React.useRef<1 | -1>(1);
  const browse = !!onNavigate && !!items && items.length > 1 && !!src;
  const index = browse ? items!.findIndex((item) => item.url === src) : -1;

  // Read by the key listener and the arrows; reassigned each render so they see the current photo.
  const step = React.useRef((dir: 1 | -1) => {});
  step.current = (dir) => {
    if (!browse || index < 0) return;
    const next = Math.min(items!.length - 1, Math.max(0, index + dir));
    if (next === index) return;
    lastDir.current = dir;
    onNavigate!(items![next]);
  };

  React.useEffect(() => {
    if (!src) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (!browse) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { event.preventDefault(); step.current(1); }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { event.preventDefault(); step.current(-1); }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [src, onClose, browse]);

  // Single-photo view only: each new photo slides in from the direction it was reached from.
  React.useEffect(() => {
    if (browse || !src || !frameRef.current) return;
    animate(frameRef.current, { opacity: [0, 1], y: [lastDir.current * 30, 0] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
  }, [src, browse]);

  if (!src || typeof document === 'undefined') return null;
  const arrowClass = 'rounded-full bg-black/60 p-2 text-white hover:bg-black/80';
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Full-size gallery image"
      className="fixed inset-0 z-[9999] flex flex-col bg-black/95 p-4"
      onClick={(event) => { event.stopPropagation(); onClose(); }}>
      <div className="relative flex min-h-0 flex-1 items-center justify-center" style={browse ? { touchAction: 'none' } : undefined}>
        {browse ? (
          <BrowseStack items={items!} index={index} onIndexChange={(i) => onNavigate!(items![i])} axis={axis} />
        ) : (
          <div ref={frameRef} className="flex h-full w-full items-center justify-center">
            <OptimizedImage src={src} alt={caption || 'Full-size gallery image'}
              className="block h-full w-full object-contain" />
          </div>
        )}
        {browse && axis === 'horizontal' ? (
          <>
            {index > 0 && (
              <button type="button" aria-label="Previous photo" title="Previous photo" className={`${arrowClass} absolute left-2 top-1/2 z-10 -translate-y-1/2`}
                onClick={(event) => { event.stopPropagation(); step.current(-1); }}>
                <ChevronLeft className="h-8 w-8" />
              </button>
            )}
            {index < items!.length - 1 && (
              <button type="button" aria-label="Next photo" title="Next photo" className={`${arrowClass} absolute right-2 top-1/2 z-10 -translate-y-1/2`}
                onClick={(event) => { event.stopPropagation(); step.current(1); }}>
                <ChevronRight className="h-8 w-8" />
              </button>
            )}
          </>
        ) : browse && (index > 0 || index < items!.length - 1) && (
          <div className="absolute right-2 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-3">
            {index > 0 && (
              <button type="button" aria-label="Previous photo" title="Previous photo" className={arrowClass}
                onClick={(event) => { event.stopPropagation(); step.current(-1); }}>
                <ChevronUp className="h-8 w-8" />
              </button>
            )}
            {index < items!.length - 1 && (
              <button type="button" aria-label="Next photo" title="Next photo" className={arrowClass}
                onClick={(event) => { event.stopPropagation(); step.current(1); }}>
                <ChevronDown className="h-8 w-8" />
              </button>
            )}
          </div>
        )}
      </div>
      {browse && (
        <p className="mt-2 text-center text-sm text-white/70" onClick={(event) => event.stopPropagation()}>
          {index + 1} / {items!.length}
        </p>
      )}
      {caption && (
        <p className="mx-auto mt-3 max-w-4xl text-center text-sm leading-relaxed text-white/85 md:text-base"
          onClick={(event) => event.stopPropagation()}>
          {caption}
        </p>
      )}
      <button type="button" aria-label="Close image" title="Close"
        className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
        onClick={(event) => { event.stopPropagation(); onClose(); }}>
        <X className="h-8 w-8" />
      </button>
    </div>,
    document.body
  );
}
