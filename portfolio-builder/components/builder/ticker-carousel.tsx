'use client';

import React from 'react';
import { animate, motion, useMotionValue, type MotionValue } from 'motion/react';

// Our own version of the Carousel and useTickerItem that motion+ sells. motion+ is a paid package,
// so these are rebuilt on motion/react with the same shape of use:
//
//   <Carousel items={[<Item key=... />]} overflow gap={40} itemSize="manual" index={active} loop />
//
//   function Item() {
//     const { offset, props } = useTickerItem();   // offset = distance (px) from the centre of the carousel
//     return <motion.li {...props}>...</motion.li>;
//   }
//
// The items sit in one row. The row moves only when `index` changes (it is not dragged).
// With `loop`, the row wraps: the item after the last one is the first, and the item before the
// first one is the last. An item's offset is 0 when it is centred, negative to its left and
// positive to its right.

type ItemSize = 'manual' | number;

const SPRING = { type: 'spring' as const, stiffness: 260, damping: 32 };
// Loop mode keeps this many items rendered on each side of the centred one.
const LOOP_RANGE = 3;

interface CarouselContextValue {
  x: MotionValue<number>;
  containerWidth: number;
  step: number;
  itemWidth: number;
  fixedWidth: boolean;
  register: (slot: number, el: HTMLElement | null) => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);
const SlotContext = React.createContext(0);

export interface CarouselProps {
  items: React.ReactNode[];
  className?: string;
  style?: React.CSSProperties;
  // Let items draw outside the carousel box instead of clipping at its edges.
  overflow?: boolean;
  // Space in px between neighbouring items.
  gap?: number;
  // 'manual' uses each item's own width (all items should be the same width); a number is a fixed width in px.
  itemSize?: ItemSize;
  // Optional controlled index: the item to centre.
  index?: number;
  // Wrap around: the item after the last is the first, and the item before the first is the last.
  loop?: boolean;
}

export function Carousel({
  items,
  className,
  style,
  overflow = false,
  gap = 0,
  itemSize = 'manual',
  index,
  loop = false,
}: CarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [containerWidth, setContainerWidth] = React.useState(0);
  const [measuredWidth, setMeasuredWidth] = React.useState(0);
  // The slot of the centred item. In loop mode slots are not limited to 0..count-1.
  const [slot, setSlot] = React.useState(0);
  const slotRef = React.useRef(0);
  const elements = React.useRef(new Map<number, HTMLElement>());
  const observer = React.useRef<ResizeObserver | null>(null);
  const count = items.length;

  const fixedWidth = typeof itemSize === 'number';
  const itemWidth = fixedWidth ? itemSize : measuredWidth;
  const step = itemWidth + gap;
  const centerOf = (k: number) => k * step + itemWidth / 2;
  // The row position that puts slot k in the middle of the carousel.
  const targetX = (k: number) => containerWidth / 2 - centerOf(k);
  const realOf = (k: number) => (count ? ((k % count) + count) % count : 0);
  const clampSlot = (k: number) => (loop ? k : Math.min(Math.max(k, 0), Math.max(0, count - 1)));

  const measure = React.useCallback(() => {
    let widest = 0;
    elements.current.forEach((el) => {
      widest = Math.max(widest, el.offsetWidth);
    });
    setMeasuredWidth((prev) => (prev === widest ? prev : widest));
  }, []);

  // Watch the carousel and its items so the layout follows resizes.
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => {
      setContainerWidth(container.clientWidth);
      measure();
    });
    observer.current = ro;
    ro.observe(container);
    elements.current.forEach((el) => ro.observe(el));
    setContainerWidth(container.clientWidth);
    measure();
    return () => {
      ro.disconnect();
      observer.current = null;
    };
  }, [measure]);

  const register = React.useCallback((k: number, el: HTMLElement | null) => {
    const prev = elements.current.get(k);
    if (prev === el) return;
    if (prev) observer.current?.unobserve(prev);
    if (el) {
      elements.current.set(k, el);
      observer.current?.observe(el);
    } else {
      elements.current.delete(k);
    }
  }, []);

  const glideTo = (k: number) => {
    slotRef.current = k;
    setSlot(k);
    animate(x, targetX(k), SPRING);
  };

  // Controlled index: glide to the requested item, taking the shorter way round when looping.
  React.useEffect(() => {
    if (index === undefined || count === 0) return;
    let delta = index - realOf(slotRef.current);
    if (loop) {
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
    }
    const k = clampSlot(slotRef.current + delta);
    if (k === slotRef.current) return;
    glideTo(k);
  }, [index, count]);

  // Keep the centred item centred when the carousel or its items change size.
  React.useEffect(() => {
    if (count === 0 || containerWidth === 0) return;
    x.set(targetX(slotRef.current));
  }, [containerWidth, step, count]);

  const context = React.useMemo<CarouselContextValue>(
    () => ({ x, containerWidth, step, itemWidth, fixedWidth, register }),
    [x, containerWidth, step, itemWidth, fixedWidth, register]
  );

  // Loop mode renders a window of slots around the centred one; otherwise every item once.
  const slots = loop
    ? Array.from({ length: LOOP_RANGE * 2 + 1 }, (_, i) => slot - LOOP_RANGE + i)
    : Array.from({ length: count }, (_, i) => i);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: 'relative', overflow: overflow ? 'visible' : 'hidden', ...style }}
    >
      <CarouselContext.Provider value={context}>
        {count > 0 && (
          <motion.ul className="absolute inset-0 m-0 list-none p-0" style={{ x }}>
            {slots.map((k) => (
              <SlotContext.Provider key={k} value={k}>
                {items[realOf(k)]}
              </SlotContext.Provider>
            ))}
          </motion.ul>
        )}
      </CarouselContext.Provider>
    </div>
  );
}

// Gives an item its place in the row and the value that says how far it is from the centre.
// Spread `props` onto the item's root element (for example a motion.li) and read `offset` for effects.
export function useTickerItem() {
  const ctx = React.useContext(CarouselContext);
  const slot = React.useContext(SlotContext);
  const offset = useMotionValue(0);

  const rowX = ctx?.x;
  const containerWidth = ctx?.containerWidth ?? 0;
  const step = ctx?.step ?? 0;
  const itemWidth = ctx?.itemWidth ?? 0;
  const center = slot * step + itemWidth / 2;

  React.useEffect(() => {
    if (!rowX) return;
    const update = (value: number) => offset.set(value + center - containerWidth / 2);
    update(rowX.get());
    return rowX.on('change', update);
  }, [rowX, center, containerWidth, offset]);

  const props = {
    ref: (el: HTMLElement | null) => ctx?.register(slot, el),
    style: {
      position: 'absolute' as const,
      top: 0,
      left: slot * step,
      height: '100%',
      width: ctx?.fixedWidth ? ctx.itemWidth : undefined,
    },
    'data-ticker-slot': slot,
  };

  return { offset, props };
}
