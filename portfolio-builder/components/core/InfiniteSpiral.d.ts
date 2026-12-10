import React from 'react';

export type SpiralAnimationMode = 'auto' | 'drag' | 'scroll' | 'all';
export type SpiralDirection = 'up' | 'down';
export type SpiralImageFit = 'cover' | 'contain';

export interface SpiralItem {
  src: string;
  alt?: string;
  href?: string;
  target?: string;
  label?: string;
  id?: string | number;
}

export interface InfiniteSpiralProps {
  /** Images shown in the spiral; strings or objects with alt/href/target/label/id. */
  items?: (string | SpiralItem)[];
  /** Travel speed in cards per second and scroll sensitivity. Default: 0.55. */
  speed?: number;
  /** Vertical travel direction. Default: 'up'. */
  direction?: SpiralDirection;
  /** Automatic motion, pointer dragging, page-scroll control or all. Default: 'auto'. */
  animationMode?: SpiralAnimationMode;
  /** Depth radius of the helix in pixels. Default: 170. */
  radius?: number;
  /** Card width in px. Default: 100. */
  cardWidth?: number;
  /** Card height in px. Default: 100. */
  cardHeight?: number;
  /** Vertical distance between neighboring cards, in px. Default: 60. */
  verticalSpacing?: number;
  /** CSS perspective applied to the 3D stage. Default: 1000. */
  perspective?: number;
  /** Number of cards used for one complete revolution. Default: 7. */
  cardsPerTurn?: number;
  /** Global angular offset in degrees. Default: 0. */
  rotation?: number;
  /** Additional clockwise card tilt in degrees. Default: 0. */
  cardTilt?: number;
  /** Card corner radius in px. Default: 10. */
  cardRadius?: number;
  /** Scale multiplier for cards nearest the center. Default: 1.2. */
  centerScale?: number;
  /** Fraction of the outer travel range used for fading (0..0.98). Default: 0.3. */
  edgeFade?: number;
  /** Maximum blur applied near the edges, in px. Default: 6. */
  edgeBlur?: number;
  /** Ease automatic motion to a stop while hovered. Default: true. */
  pauseOnHover?: boolean;
  /** Object fit used by every image. Default: 'cover'. */
  imageFit?: SpiralImageFit;
  /** Grayscale applied to every image (0..1). Default: 0. */
  grayscale?: number;
  className?: string;
}

declare const InfiniteSpiral: React.FC<InfiniteSpiralProps>;

export default InfiniteSpiral;