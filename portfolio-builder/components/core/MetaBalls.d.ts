import type { CSSProperties } from 'react';

export type MetaBallsVariant = 'solid' | 'outline' | 'contour';
export type MetaBallsMotion = 'orbit' | 'drift' | 'lava';

export interface MetaBallsProps {
  /** Color of the blobs. */
  color?: string;
  /** Color of the cursor blob; blends into any blob it merges with. */
  cursorBallColor?: string;
  /** Filled blobs, a single outline, or an outline with contour rings. */
  variant?: MetaBallsVariant;
  /** How the blobs move. */
  motion?: MetaBallsMotion;
  /** Speed of the motion. */
  speed?: number;
  /** Size of the world shown in the view; higher zooms out. */
  animationSize?: number;
  /** Number of blobs, up to 50. */
  ballCount?: number;
  /** How far blobs travel from the center. Lower packs them together. */
  clumpFactor?: number;
  /** How far blobs reach toward each other before merging, 0–1. */
  gooeyness?: number;
  /** How strongly merged blobs cling before the neck snaps, 0–1. */
  stickiness?: number;
  /** How much blobs stretch in their direction of motion, 0–1. */
  stretch?: number;
  /** How much blobs jiggle after stretching or being pushed, 0–1. */
  wobble?: number;
  /** The cursor blob follows the pointer and pushes others aside. */
  enableMouseInteraction?: boolean;
  /** Size of the cursor blob. */
  cursorBallSize?: number;
  /** How quickly the cursor blob catches up with the pointer. Lower is smoother. */
  hoverSmoothness?: number;
  /** Clicking makes the cursor blob pulse and splash the others outward. */
  clickBurst?: boolean;
  /** Width of the lines in outline/contour variants, in px. */
  lineWidth?: number;
  /** Number of contour rings around the outline. */
  rings?: number;
  /** Starts as a single drop that buds into the blobs on first view. */
  intro?: boolean;
  /** Renders on a transparent background instead of black. */
  enableTransparency?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare const MetaBalls: (props: MetaBallsProps) => JSX.Element;

export default MetaBalls;