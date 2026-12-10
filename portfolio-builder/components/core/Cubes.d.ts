import type { CSSProperties } from 'react';

export type CubesEdgeStyle = 'solid' | 'dashed' | 'dotted' | 'none';

export interface CubesProps {
  /** Number of cubes on each side of the grid. */
  gridSize?: number;
  /** Space between cubes, as a fraction of a cell. */
  gap?: number;
  /** Color of the cube faces. Match the page background for a cut-out look. */
  faceColor?: string;
  /** Color of the cube outlines. */
  edgeColor?: string;
  /** Width of the outlines in px. */
  edgeWidth?: number;
  /** How the cube outlines are drawn. */
  edgeStyle?: CubesEdgeStyle;
  /** Opacity of the faces, 0 for wireframes to 1 for solid cubes. */
  faceOpacity?: number;
  /** How much turned cube sides pick up light. */
  shading?: number;
  /** How far cubes turn to face the cursor, in degrees. */
  maxAngle?: number;
  /** How far the cursor reaches, in cubes. */
  radius?: number;
  /** How quickly cubes respond. */
  speed?: number;
  /** Overshoot/wobble as cubes settle, 0–1. */
  bounce?: number;
  /** How strongly fast cursor sweeps spin the cubes they pass over. */
  brush?: number;
  /** Camera perspective, 0 flat to 1 strong depth. */
  perspective?: number;
  /** Drifts a gentle wave across the grid while the cursor is away. */
  autoAnimate?: boolean;
  /** Clicking sends a ripple through the cubes that lights up their edges. */
  rippleOnClick?: boolean;
  /** Color the ripple lights the cubes with. */
  rippleColor?: string;
  /** Speed of the ripple. */
  rippleSpeed?: number;
  /** Cubes tumble into place from the center on mount. */
  intro?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare const Cubes: (props: CubesProps) => JSX.Element;

export default Cubes;