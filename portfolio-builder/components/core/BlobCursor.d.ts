import type { CSSProperties } from 'react';

export type BlobMaterial = 'chrome' | 'jelly' | 'pearl' | 'ink';
export type BlobBlend = 'normal' | 'difference' | 'exclusion' | 'multiply' | 'screen' | 'overlay';

export interface BlobCursorProps {
  /** Chrome is liquid metal, jelly a glossy colored gel, pearl an
   * iridescent shell and ink a flat goo. */
  material?: BlobMaterial;
  /** Tints the reflections on chrome and pearl; fills jelly and ink. */
  color?: string;
  /** How the blob mixes with the page under it. */
  blend?: BlobBlend;
  /** Diameter of the main blob in pixels. */
  size?: number;
  /** Drift from a perfect sphere, 0 round to 1 shapeshifting. */
  morph?: number;
  /** How fast the shape keeps changing, 0 frozen to 1 boiling. */
  morphSpeed?: number;
  /** How tall the liquid stands, 0 flat to 1 full bead. */
  depth?: number;
  /** Links in the liquid tail, 0–16. */
  trail?: number;
  /** How lazily the blob follows the pointer, 0 tight to 1 floaty. */
  lag?: number;
  /** Syrupiness where tail and droplets meet the blob, 0–1. */
  goo?: number;
  /** Teardrop pull-out while moving, 0 short to 1 long comet. */
  stretch?: number;
  /** Bounciness when it stops, turns or gets clicked, 0–1. */
  wobble?: number;
  /** Droplets flung off the tail on fast moves, 0–1. */
  drip?: number;
  /** Clicking bursts droplets out of the blob. */
  splash?: boolean;
  /** Droplets per click, 1–32. */
  splashCount?: number;
  /** Droplet launch speed, 0–1. */
  splashSpeed?: number;
  /** Droplet size relative to the blob, 0–1. */
  splashSize?: number;
  /** Downward pull on flying droplets, 0–1. */
  splashGravity?: number;
  /** How quickly the blob regrows after a splash, 0–1. */
  regrow?: number;
  /** Strength of highlights and reflections, 0–1. */
  shine?: number;
  /** Casts a soft shadow under the blob. */
  shadow?: boolean;
  /** Hides the system cursor over the area. */
  hideCursor?: boolean;
  className?: string;
  style?: CSSProperties;
}

declare const BlobCursor: (props: BlobCursorProps) => JSX.Element;

export default BlobCursor;