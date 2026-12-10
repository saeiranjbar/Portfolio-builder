import type { CSSProperties } from 'react';

export type PaperCrumpleState = 'holding' | 'flat' | 'crumpled' | 'creased';

export interface PaperCrumpleProps {
  /** Required image URL. PNG transparency is preserved; remote servers must allow CORS. */
  src: string;
  alt?: string;
  /** Optional image printed on the reverse. Otherwise the back uses paperColor. */
  backSrc?: string;
  /** Unfolded paper width in pixels. */
  width?: number;
  /** Unfolded paper height in pixels. Determines the sheet aspect ratio. */
  height?: number;
  /** Height of the full-width stage in pixels, including space to drag. */
  sceneHeight?: number;
  imageFit?: 'cover' | 'contain';
  /** Freeze the current crumple, unfold completely, or unfold with lasting crease relief. */
  releaseBehavior?: 'stay' | 'restore' | 'creased';
  /** Maximum fold amount while held, 0 (flat) to 1 (fully crumpled). */
  crumpleAmount?: number;
  /** Approximate settling time in seconds while holding. */
  crumpleDuration?: number;
  /** Approximate unfolding time in seconds. */
  releaseDuration?: number;
  /** Number of crease guides in the paper solver, 3–16. */
  foldCount?: number;
  /** Rounded wrinkles (0) to angular creases (1). */
  foldSharpness?: number;
  /** Compression depth, 0–2. Higher values produce a tighter wad. */
  wrinkleDepth?: number;
  /** Residual relief 0–1 for the creased release mode. */
  creaseStrength?: number;
  /** Color of the unprinted back of the sheet. */
  paperColor?: string;
  roughness?: number;
  /** Fine paper-grain bump strength, 0–1. */
  paperTexture?: number;
  lightIntensity?: number;
  /** Direction of the key light in degrees. 0 shines from above. */
  lightAngle?: number;
  shadow?: boolean;
  shadowOpacity?: number;
  /** Move the sheet while held. */
  draggable?: boolean;
  /** Maximum tilt in degrees while dragging. 0 disables tilt. */
  dragRotation?: number;
  /** Maximum resting offset on each axis, in pixels. */
  dragRadius?: number;
  returnToOrigin?: boolean;
  /** Initial sheet rotation in degrees. */
  rotation?: number;
  /** Seed for a repeatable arrangement of folds and paper grain. */
  seed?: number;
  /** Simulation detail, clamped to 32–96. */
  detail?: number;
  disabled?: boolean;
  /** Change this value to reset position, crumple and accumulated creases immediately. */
  resetKey?: number | string;
  /** Reports holding, then the selected release state. */
  onStateChange?: (state: PaperCrumpleState) => void;
  /** Called if WebGL initialization or image loading fails. */
  onError?: (error: Error) => void;
  className?: string;
  style?: CSSProperties;
}

export default function PaperCrumple(props: PaperCrumpleProps): JSX.Element;