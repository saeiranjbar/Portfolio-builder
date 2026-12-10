'use client';

// -----------------------------------------------------------------------------
// NOTE: This is an INDEPENDENT APPROXIMATION of the React Bits "StickerPeel"
// component, written from scratch (the upstream WebGL source could not be
// retrieved verbatim for this project). It keeps the SAME public props as the
// original so the real component can replace this file as a drop-in later.
// The peel is implemented as a CSS corner flap (back-colored, rounded curl,
// cast shadow) that grows toward the configured hover/press percentages, plus
// drag-and-throw physics within the parent element.
// -----------------------------------------------------------------------------

import { useEffect, useRef } from 'react';
import './StickerPeel.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const shadeColor = (value, amount) => {
  // Resolve a CSS color via a probe canvas, then lighten (amount > 0) or darken.
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = '#d4d4d8';
  probe.fillStyle = String(value || '#d4d4d8');
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  const mix = c => Math.round(clamp(amount >= 0 ? c + (255 - c) * amount : c * (1 + amount), 0, 255));
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};

// peelDirection (deg clockwise from top, 0..360) mapped to its nearest corner.
const CORNER_GRADIENTS = { tl: '135deg', tr: '225deg', bl: '45deg', br: '315deg' };
const directionToCorner = degrees => {
  const angle = ((degrees % 360) + 360) % 360;
  if (angle >= 315 || angle < 45) return 'tr';
  if (angle < 135) return 'br';
  if (angle < 225) return 'bl';
  return 'tl';
};

export default function StickerPeel({
  imageSrc,
  width = 200,
  rotate = 0,
  peelDirection = 0,
  peelBackHoverPct = 25,
  peelBackActivePct = 40,
  curlRadius = 12,
  finish = 'gloss',
  backColor = '#d4d4d8',
  lightingIntensity = 0.5,
  shadowIntensity = 0.6,
  followPointer = true,
  draggable = true,
  swing = 1,
  friction = 0.5,
  bounce = 0.35,
  intro = true,
  initialPosition = 'center',
  onDragStart,
  onDragEnd,
  dpr,
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const artRef = useRef(null);
  const imgRef = useRef(null);
  const flapRef = useRef(null);
  const sheenRef = useRef(null);
  const settingsRef = useRef(null);
  settingsRef.current = {
    imageSrc,
    width: Math.max(16, width),
    rotate,
    peelDirection,
    hoverPeel: clamp(peelBackHoverPct, 0, 100) / 100,
    activePeel: clamp(peelBackActivePct, 0, 100) / 100,
    curlRadius: Math.max(2, curlRadius),
    finish,
    backColor,
    lighting: clamp(lightingIntensity, 0, 1),
    shadow: clamp(shadowIntensity, 0, 1),
    followPointer,
    draggable,
    swing: clamp(swing, 0, 3),
    friction: clamp(friction, 0, 1),
    bounce: clamp(bounce, 0, 1),
    intro,
    initialPosition,
    onDragStart,
    onDragEnd
  };

  useEffect(() => {
    const root = rootRef.current;
    const art = artRef.current;
    const img = imgRef.current;
    const flap = flapRef.current;
    const sheen = sheenRef.current;
    const parent = root?.parentElement;
    if (!root || !art || !img || !flap || !sheen || !parent) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const state = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      placed: false,
      aspect: 1,
      peel: 0,
      corner: directionToCorner(settingsRef.current.peelDirection),
      hover: false,
      press: null,
      swing: 0,
      local: { x: 0.5, y: 0.5 },
      introWait: settingsRef.current.intro && !reduce,
      introDone: !(settingsRef.current.intro && !reduce)
    };
    let raf = 0;
    let last = 0;
    let resizePending = true;

    const stickerW = () => settingsRef.current.width;
    const stickerH = () => settingsRef.current.width * state.aspect;

    const confine = () => {
      const s = settingsRef.current;
      const minX = -stickerW() * 0.35;
      const maxX = parent.clientWidth - stickerW() * 0.65;
      const minY = -stickerH() * 0.35;
      const maxY = parent.clientHeight - stickerH() * 0.65;
      if (state.x < minX) {
        state.x = minX;
        if (state.vx < 0) state.vx = -state.vx * s.bounce;
      } else if (state.x > maxX) {
        state.x = maxX;
        if (state.vx > 0) state.vx = -state.vx * s.bounce;
      }
      if (state.y < minY) {
        state.y = minY;
        if (state.vy < 0) state.vy = -state.vy * s.bounce;
      } else if (state.y > maxY) {
        state.y = maxY;
        if (state.vy > 0) state.vy = -state.vy * s.bounce;
      }
    };

    const measure = () => {
      resizePending = false;
      if (img.naturalWidth > 0) state.aspect = img.naturalHeight / img.naturalWidth;
      root.style.width = `${stickerW()}px`;
      root.style.height = `${stickerH()}px`;
      if (!state.placed && parent.clientWidth > 0) {
        const start = settingsRef.current.initialPosition;
        const offset = start && typeof start === 'object' ? start : { x: 0, y: 0 };
        state.x = parent.clientWidth / 2 - stickerW() / 2 + (offset.x || 0);
        state.y = parent.clientHeight / 2 - stickerH() / 2 + (offset.y || 0);
        state.placed = true;
      }
      confine();
    };

    const toParent = event => {
      const rect = parent.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
const frame = now => {
      raf = 0;
      const s = settingsRef.current;
      const dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
      last = now;
      if (resizePending) measure();

      const press = state.press;
      const drag = press && press.moving ? press : null;
      if (drag) {
        // Follow the grab point directly; velocity comes from recent samples.
        state.x = drag.pointer.x - drag.grab.x;
        state.y = drag.pointer.y - drag.grab.y;
        confine();
        const nowMs = performance.now();
        const recent = drag.samples.filter(sample => nowMs - sample.t < 90);
        if (recent.length > 1) {
          const a = recent[0];
          const b = recent[recent.length - 1];
          const span = Math.max(b.t - a.t, 16) / 1000;
          state.vx = clamp((b.x - a.x) / span, -2600, 2600);
          state.vy = clamp((b.y - a.y) / span, -2600, 2600);
        }
      } else {
        const decay = Math.exp(-dt * (1.5 + 9 * s.friction));
        state.vx *= decay;
        state.vy *= decay;
        if (Math.hypot(state.vx, state.vy) < 4) {
          state.vx = 0;
          state.vy = 0;
        }
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        confine();
      }

      // Swing: lean into horizontal motion, ease back to rest.
      const swingTarget = reduce ? 0 : clamp(-state.vx * 0.02, -16, 16) * s.swing;
      state.swing += (swingTarget - state.swing) * (1 - Math.exp(-dt / 0.18));

      // Peel: ease toward the active/hover percentage.
      const peelTarget = press ? s.activePeel : state.hover ? s.hoverPeel : 0;
      const peelEase = reduce ? 1 : 1 - Math.exp(-dt / 0.12);
      state.peel += (peelTarget - state.peel) * peelEase;
      if (Math.abs(state.peel - peelTarget) < 0.002) state.peel = peelTarget;

      render();

      const moving =
        !state.introDone ||
        !!press ||
        Math.abs(state.peel - peelTarget) > 0.0005 ||
        Math.abs(state.swing) > 0.05 ||
        Math.abs(swingTarget) > 0.05 ||
        state.vx !== 0 ||
        state.vy !== 0;
      if (moving && !document.hidden) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const render = () => {
      const s = settingsRef.current;
      root.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
      if (state.introDone) {
        art.style.transform = `rotate(${((s.rotate + state.swing) * Math.PI) / 180}rad)`;
      }
      // Peel flap at the active corner.
      const peelPx = state.peel * Math.min(stickerW(), stickerH()) * 0.85;
      if (peelPx < 3) {
        flap.style.display = 'none';
      } else {
        const w = stickerW();
        const h = stickerH();
        const f = peelPx;
        const tips = {
          tl: { left: -f / 2, top: -f / 2 },
          tr: { left: w - f / 2, top: -f / 2 },
          bl: { left: -f / 2, top: h - f / 2 },
          br: { left: w - f / 2, top: h - f / 2 }
        };
        const tip = tips[state.corner];
        flap.style.display = 'block';
        flap.style.width = `${f}px`;
        flap.style.height = `${f}px`;
        flap.style.left = `${tip.left}px`;
        flap.style.top = `${tip.top}px`;
        flap.style.background = `linear-gradient(${CORNER_GRADIENTS[state.corner]}, ${shadeColor(
          s.backColor,
          -0.22
        )}, ${s.backColor} 55%, ${shadeColor(s.backColor, 0.25)})`;
        flap.style.borderRadius = `${Math.max(4, s.curlRadius)}px`;
        flap.style.boxShadow = `0 ${2 + f * 0.06}px ${6 + f * 0.15}px rgba(0, 0, 0, ${0.45 * s.shadow})`;
      }
      // Sheen follows the pointer over the sticker.
      const sheenAmount = state.hover || state.press ? s.lighting : s.lighting * 0.35;
      sheen.style.opacity = String(clamp(sheenAmount, 0, 1));
      sheen.style.background = `radial-gradient(circle at ${state.local.x * 100}% ${
        state.local.y * 100
      }%, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0) 60%)`;
      img.style.filter = `drop-shadow(0 ${4 + 6 * s.shadow}px ${8 + 10 * s.shadow}px rgba(0, 0, 0, ${
        0.14 + 0.3 * s.shadow
      }))`;
    };

    const wake = () => {
      if (!raf && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
const updateLocal = event => {
      const rect = root.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      state.local = { x: clamp(x, 0, 1), y: clamp(y, 0, 1) };
      if (settingsRef.current.followPointer) {
        const xs = x < 0.5 ? 'l' : 'r';
        const ys = y < 0.5 ? 't' : 'b';
        state.corner = `${ys}${xs}`;
      }
    };

    const onEnter = event => {
      state.hover = true;
      updateLocal(event);
      wake();
    };
    const onLeave = () => {
      if (state.press) return;
      state.hover = false;
      state.corner = directionToCorner(settingsRef.current.peelDirection);
      wake();
    };
    const onMove = event => {
      updateLocal(event);
      const press = state.press;
      if (press && press.id === event.pointerId) {
        const point = toParent(event);
        press.pointer = point;
        if (!press.moving && Math.hypot(point.x - press.origin.x, point.y - press.origin.y) > 3) {
          press.moving = settingsRef.current.draggable;
          if (press.moving) settingsRef.current.onDragStart?.();
        }
        press.samples.push({ x: point.x, y: point.y, t: performance.now() });
        if (press.samples.length > 8) press.samples.shift();
      }
      wake();
    };
    const onDown = event => {
      if (event.button !== 0) return;
      // Keep the builder's own drag/select systems out of the sticker drag.
      event.stopPropagation();
      const point = toParent(event);
      state.press = {
        id: event.pointerId,
        grab: { x: point.x - state.x, y: point.y - state.y },
        origin: point,
        pointer: point,
        moving: false,
        samples: [{ x: point.x, y: point.y, t: performance.now() }]
      };
      state.vx = 0;
      state.vy = 0;
      root.setPointerCapture?.(event.pointerId);
      if (settingsRef.current.draggable) root.style.cursor = 'grabbing';
      event.preventDefault();
      wake();
    };
    const onUp = event => {
      const press = state.press;
      if (!press || press.id !== event.pointerId) return;
      state.press = null;
      if (root.hasPointerCapture?.(event.pointerId)) root.releasePointerCapture(event.pointerId);
      root.style.cursor = '';
      updateLocal(event);
      if (event.pointerType !== 'mouse') state.hover = false;
      if (press.moving) {
        if (reduce) {
          state.vx = 0;
          state.vy = 0;
        }
        settingsRef.current.onDragEnd?.();
      }
      wake();
    };

    const onLoaded = () => {
      resizePending = true;
      if (state.introWait && !state.introDone) {
        root.classList.add('sp-intro');
        state.introDone = true;
        window.setTimeout(() => root.classList.remove('sp-intro'), 1100);
      }
      wake();
    };
    const onResize = () => {
      resizePending = true;
      wake();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    img.addEventListener('load', onLoaded);
    window.addEventListener('resize', onResize);
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(parent);
    if (img.complete) onLoaded();
    measure();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      img.removeEventListener('load', onLoaded);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`sticker-peel${className ? ` ${className}` : ''}`}
      style={{ cursor: draggable ? 'grab' : undefined, ...style }}
    >
      <div ref={artRef} className={`sticker-peel-art is-${finish}`}>
        <img ref={imgRef} className="sticker-peel-img" src={imageSrc} alt="" draggable={false} />
        <div className="sticker-peel-finish" />
        <div ref={sheenRef} className="sticker-peel-sheen" />
        <div ref={flapRef} className="sticker-peel-flap" />
      </div>
    </div>
  );
}