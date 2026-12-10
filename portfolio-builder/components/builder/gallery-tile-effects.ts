import { motionValue, styleEffect, transformValue, animate } from 'motion';
import { attachGalleryTileHover } from './gallery-tile-hover';

// Optional per-tile effects for gallery photos: hover zoom and blur-in on scroll.
// Both are attached through one React ref callback. The callback is cached per combination
// of options, so its identity only changes when an option changes. Re-renders therefore don't
// re-run the effects (which would restart the blur).

// Blur 12px to 0 each time the tile scrolls into view, and back to 12px when it leaves.
function applyBlurIn(element: HTMLElement): () => void {
  const blur = motionValue(12);
  const filter = transformValue(() => `blur(${blur.get()}px)`);
  const stopStyle = styleEffect(element, { filter });

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) animate(blur, 0, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
    else animate(blur, 12, { duration: 0 });
  }, { threshold: 0.3 });
  observer.observe(element);

  return () => {
    observer.disconnect();
    stopStyle();
  };
}

type TileRef = (element: HTMLElement | null) => (() => void) | undefined;
const cache = new Map<string, TileRef>();

export function galleryTileRef(hoverOn: boolean, blurOn: boolean): TileRef {
  const key = `${hoverOn}|${blurOn}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const ref: TileRef = (element) => {
    if (!element) return undefined;
    const cleanups: (() => void)[] = [];
    if (hoverOn) {
      const stop = attachGalleryTileHover(element);
      if (stop) cleanups.push(stop);
    }
    if (blurOn && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cleanups.push(applyBlurIn(element));
    }
    return () => cleanups.forEach((cleanup) => cleanup());
  };
  cache.set(key, ref);
  return ref;
}
