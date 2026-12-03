import type { ReactNode } from 'react';

export interface FlipCardProps {
  /** Content of the front face. */
  front?: ReactNode;
  /** Content of the back face. */
  back?: ReactNode;
  /** Controlled state: true shows the back. Omit it to let the card manage itself. */
  flipped?: boolean;
  /** Start on the back face. */
  defaultFlipped?: boolean;
  /** Fires when a click, drag, flick or key lands on the other face. */
  onFlipChange?: (flipped: boolean) => void;
  /** y turns the card sideways and drags horizontally; x turns it over the top. */
  axis?: 'x' | 'y';
  /** A press without movement flips the card. */
  flipOnClick?: boolean;
  /** Drag to turn the card by hand; it springs to the nearest face with flick velocity. */
  draggable?: boolean;
  /** Pixels of drag for a half turn. 0 uses the card width (or height on the x axis). */
  dragDistance?: number;
  /** The card leans toward the cursor on hover. */
  tilt?: boolean;
  /** Largest tilt angle in degrees. */
  tiltMax?: number;
  /** A soft sheen that follows the cursor. */
  glare?: boolean;
  /** Strength of the sheen at its centre. */
  glareOpacity?: number;
  /** Lift while hovered or held. */
  hoverScale?: number;
  /** Viewing distance in px. Smaller is more dramatic. */
  perspective?: number;
  /** Stiffness of the flip spring. */
  stiffness?: number;
  /** Damping of the flip spring. Lower overshoots more. */
  damping?: number;
  /** Card width in px, capped at the parent. */
  width?: number;
  height?: number;
  radius?: number;
  /** Surface of both faces. */
  background?: string;
  /** Text colour of both faces. */
  color?: string;
  /** A soft shadow beneath the card that narrows as it turns edge on. */
  shadow?: boolean;
  shadowColor?: string;
  shadowOpacity?: number;
  /** Dimmed, flat and inert. */
  disabled?: boolean;
  /** Accessible name; the face is carried by aria-pressed. */
  ariaLabel?: string;
  className?: string;
}

export default function FlipCard(props: FlipCardProps): JSX.Element;