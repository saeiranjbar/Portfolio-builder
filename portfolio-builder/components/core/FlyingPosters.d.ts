import type { CSSProperties } from 'react';

export type FlyingPostersItem = string | { image: string; link?: string; alt?: string };
export type FlyingPostersAxis = 'vertical' | 'horizontal' | 'diagonal';

export interface FlyingPostersProps {
  /** Images for the posters; each is cropped to fill its poster and they repeat to fill the view. */
  items?: FlyingPostersItem[];
  /** Width of each poster in pixels at the default camera. */
  planeWidth?: number;
  /** Height of each poster in pixels at the default camera. */
  planeHeight?: number;
  /** How far one corner of a poster turns ahead of the other, which gives the twist. */
  distortion?: number;
  /** How quickly the posters catch up with the wheel and drag. Lower values glide longer. */
  scrollEase?: number;
  /** Field of view of the camera in degrees. Wider angles zoom out. */
  cameraFov?: number;
  /** Distance of the camera from the posters. */
  cameraZ?: number;
  /** Space between posters in pixels. Defaults to spacing that follows the camera. */
  gap?: number;
  /** How far each poster turns while it crosses the view, in degrees. */
  rotation?: number;
  /** Axis the posters turn around. */
  axis?: FlyingPostersAxis;
  /** Number of poster columns. */
  columns?: number;
  /** Space between columns in pixels. */
  columnGap?: number;
  /** Moves every other column in the opposite direction. */
  alternate?: boolean;
  /** Corner radius of the posters in pixels. */
  radius?: number;
  /** Drift in pixels per second while nobody scrolls. Negative values drift down. */
  speed?: number;
  /** How far the posters lean back with fast scrolling, 0–2. */
  lean?: number;
  /** Fades the posters out toward the top and bottom edges, 0–1. */
  fade?: number;
  /** Darkens the posters as they turn away, 0–1. */
  shading?: number;
  /** Scrolls the posters with the mouse wheel while hovered. */
  wheel?: boolean;
  /** Scrolls the posters by dragging them. */
  drag?: boolean;
  /** Moves the posters along with the page scroll, as a multiplier. 0 turns it off. */
  pageScroll?: number;
  /** Called when a poster is clicked or tapped. */
  onItemClick?: (item: FlyingPostersItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

declare function FlyingPosters(props: FlyingPostersProps): JSX.Element;

export default FlyingPosters;