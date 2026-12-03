import { animate, press } from 'motion';

// Double-tap (or double-click) on a photo springs a white heart out of the tap point,
// with a ring of particles. Based on the motion double-tap example. The like button and
// like counter from that example are left out: a portfolio shouldn't show invented counts.
//
// motion 14's press() has no `count` option, so taps are counted here. A single click
// on a tile or project card opens a lightbox or detail view, so while this effect is on,
// a single click is held for the double-tap window and only fires if no second tap came.

const TAP_WINDOW_MS = 300;
const TAP_DISTANCE_PX = 40;
const HEART_PATH =
  'M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z';

// Taps on the like bar (rendered inside the tile) belong to its button, not to the photo.
function inLikeBar(target: EventTarget | null): boolean {
  return target instanceof Element && !!target.closest('[data-like-bar]');
}

function burst(photo: HTMLElement, x: number, y: number) {
  const container = document.createElement('div');
  Object.assign(container.style, {
    position: 'absolute', left: `${x}px`, top: `${y}px`, width: '0px', height: '0px',
    pointerEvents: 'none', zIndex: '20',
  });
  container.innerHTML = `<svg width="96" height="96" viewBox="0 0 24 24" aria-hidden="true" style="position:absolute;left:-48px;top:-48px;opacity:0;transform:scale(0);filter:drop-shadow(0 6px 16px rgba(0,0,0,0.25))"><path d="${HEART_PATH}" fill="#ffffff" /></svg>`;
  photo.append(container);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const particle = document.createElement('span');
    Object.assign(particle.style, {
      position: 'absolute', left: '-4px', top: '-4px', width: '8px', height: '8px',
      borderRadius: '50%', background: '#ffffff',
    });
    container.append(particle);
    animate(
      particle,
      { x: Math.cos(angle) * 64, y: Math.sin(angle) * 64, scale: [1, 0], opacity: [1, 1, 0] },
      { duration: 0.6, ease: [0.2, 0, 0, 1], delay: 0.06 },
    );
  }

  const heart = container.firstElementChild as HTMLElement;
  // A bouncy spring overshoots, so the heart pops
  animate(
    heart,
    { scale: [0, 1], opacity: [0, 1], rotate: [0, Math.random() * 30 - 15] },
    { type: 'spring', visualDuration: 0.3, bounce: 0.6, opacity: { duration: 0.1 } },
  );
  // The exit runs on the container so it doesn't stop the pop
  animate(
    container,
    { y: -48, scale: 0.7, opacity: 0 },
    { duration: 0.35, ease: 'easeIn', delay: 0.5 },
  ).then(() => container.remove());
}

// Wires one photo: counts taps, fires the heart on a double tap, and holds single clicks.
function bindDoubleTap(photo: HTMLElement, signal: AbortSignal): VoidFunction {
  let lastTap: { t: number; x: number; y: number } | null = null;
  let pendingClick: number | null = null;
  let doubleTapAt = 0;
  let replaying = false;

  const cancelPress = press(photo, (_target, startEvent) => {
    if (inLikeBar(startEvent.target)) return;
    return (endEvent, { success }) => {
    if (!success) return;
    const rect = photo.getBoundingClientRect();
    const hasPointer = typeof (endEvent as PointerEvent).clientX === 'number';
    let x = hasPointer ? (endEvent as PointerEvent).clientX - rect.left : rect.width / 2;
    let y = hasPointer ? (endEvent as PointerEvent).clientY - rect.top : rect.height / 2;
    if (x <= 0 || y <= 0 || x >= rect.width || y >= rect.height) {
      x = rect.width / 2;
      y = rect.height / 2;
    }

    const now = performance.now();
    const isDouble = !!lastTap && now - lastTap.t < TAP_WINDOW_MS
      && Math.hypot(x - lastTap.x, y - lastTap.y) < TAP_DISTANCE_PX;
    lastTap = isDouble ? null : { t: now, x, y };
    if (!isDouble) return;

    if (pendingClick !== null) {
      window.clearTimeout(pendingClick);
      pendingClick = null;
    }
    doubleTapAt = now;
    burst(photo, x, y);
    // The like bar listens for this and marks the photo liked
    photo.dispatchEvent(new CustomEvent('pb-double-tap'));
    };
  });

  // Hold single clicks briefly so a double tap doesn't also open the lightbox/detail view.
  const onClick = (event: MouseEvent) => {
    if (replaying || inLikeBar(event.target)) return;
    if (performance.now() - doubleTapAt < TAP_WINDOW_MS * 2) {
      // Second tap of a double tap: swallow it
      event.stopPropagation();
      event.preventDefault();
      return;
    }
    event.stopPropagation();
    event.preventDefault();
    if (pendingClick !== null) window.clearTimeout(pendingClick);
    pendingClick = window.setTimeout(() => {
      pendingClick = null;
      replaying = true;
      photo.click();
      replaying = false;
    }, TAP_WINDOW_MS);
  };
  photo.addEventListener('click', onClick, { capture: true, signal });

  return () => {
    if (pendingClick !== null) window.clearTimeout(pendingClick);
    cancelPress();
  };
}

// Attaches the double-tap heart to every `[data-double-tap]` element inside `root`.
// motion's press() only attaches to elements that exist when it is called, so a
// MutationObserver binds photos that render later. Returns a cleanup for all listeners.
export function attachDoubleTapHeart(root: HTMLElement | null, enabled: boolean): () => void {
  if (!root || !enabled) return () => {};
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return () => {};

  const controller = new AbortController();
  const bound = new WeakSet<Element>();
  const cleanups: VoidFunction[] = [];

  const scan = () => {
    root.querySelectorAll<HTMLElement>('[data-double-tap]').forEach((photo) => {
      if (bound.has(photo)) return;
      bound.add(photo);
      cleanups.push(bindDoubleTap(photo, controller.signal));
    });
  };

  scan();
  const observer = new MutationObserver(scan);
  observer.observe(root, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    controller.abort();
    cleanups.forEach((cleanup) => cleanup());
  };
}
