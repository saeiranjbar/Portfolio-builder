import type { CSSProperties } from 'react';

export type StickerFinish = 'gloss' | 'matte' | 'holo';

export interface StickerPeelProps {
  /** Sticker image. Use a PNG with a transparent background so the die-cut outline shows. */
  imageSrc: string;
  /** Width of the sticker in pixels. */
  width?: number;
  /** Resting rotation of the sticker in degrees. */
  rotate?: number;
  /** Edge that peels, in degrees clockwise from the top. */
  peelDirection?: number;
  /** How far the sticker peels back on hover, as a percentage of its size. */
  peelBackHoverPct?: number;
  /** How far the sticker peels back while pressed or dragged. */
  peelBackActivePct?: number;
  /** Radius of the curl where the sticker bends, in pixels. */
  curlRadius?: number;
  /** Surface of the sticker. */
  finish?: StickerFinish;
  /** Color of the back of the sticker, seen on the peeled part. */
  backColor?: string;
  /** Strength of the highlights that follow the cursor, 0–1. */
  lightingIntensity?: number;
  /** Strength of the shadows under the sticker and the peeled part, 0–1. */
  shadowIntensity?: number;
  /** Peels the edge or corner nearest the cursor. */
  followPointer?: boolean;
  /** Lets the sticker be picked up, dragged and thrown around its parent. */
  draggable?: boolean;
  /** How much the sticker swings while dragging, 0–3. */
  swing?: number;
  /** How quickly a thrown sticker slides to a stop, 0 (ice) to 1 (felt). */
  friction?: number;
  /** How much speed a thrown sticker keeps when hitting the parent's edge, 0–1. */
  bounce?: number;
  /** Drops the sticker onto the surface on mount. */
  intro?: boolean;
  /** Starting position: 'center' or an offset from the parent's center, in pixels. */
  initialPosition?: 'center' | { x: number; y: number };
  /** Called when the sticker starts being dragged. */
  onDragStart?: () => void;
  /** Called when the sticker is released. */
  onDragEnd?: () => void;
  /** Maximum device pixel ratio (unused by the CSS approximation; kept for API parity). */
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare function StickerPeel(props: StickerPeelProps): JSX.Element;

export default StickerPeel;