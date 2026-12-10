import type { CSSProperties, ReactNode } from 'react';

export type OrbitShape =
  | 'ellipse'
  | 'circle'
  | 'square'
  | 'rectangle'
  | 'triangle'
  | 'star'
  | 'heart'
  | 'infinity'
  | 'wave'
  | 'custom';

export type OrbitDirection = 'normal' | 'reverse';
export type OrbitEasing = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';

export interface OrbitImageEntry {
  src: string;
  alt?: string;
}

export interface OrbitImagesProps {
  images?: Array<string | OrbitImageEntry>;
  altPrefix?: string;
  shape?: OrbitShape;
  customPath?: string;
  baseWidth?: number;
  radiusX?: number;
  radiusY?: number;
  radius?: number;
  starPoints?: number;
  starInnerRatio?: number;
  rotation?: number;
  duration?: number;
  itemSize?: number;
  direction?: OrbitDirection;
  fill?: boolean;
  depth?: number;
  alignToPath?: boolean;
  itemRadius?: number | string;
  shadow?: number;
  hoverScale?: number;
  hoverSpeed?: number;
  draggable?: boolean;
  clickToFront?: boolean;
  onItemClick?: (index: number, src: string) => void;
  showPath?: boolean;
  pathColor?: string;
  pathWidth?: number;
  pathDash?: number;
  easing?: OrbitEasing;
  paused?: boolean;
  intro?: boolean;
  centerContent?: ReactNode;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: CSSProperties;
}

declare const OrbitImages: (props: OrbitImagesProps) => JSX.Element;

export default OrbitImages;