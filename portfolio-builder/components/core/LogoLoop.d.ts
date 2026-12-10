import type { CSSProperties, Key, ReactElement, ReactNode } from 'react';

export interface LogoNodeItem {
  node: ReactNode;
  title?: string;
  href?: string;
  hoverColor?: string;
  ariaLabel?: string;
}

export interface LogoImageItem {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt?: string;
  title?: string;
  href?: string;
  hoverColor?: string;
  ariaLabel?: string;
}

export type LogoItem = LogoNodeItem | LogoImageItem;

export type LogoLoopDirection = 'left' | 'right' | 'up' | 'down';
export type LogoLoopLayout = 'line' | 'wave' | 'arc' | 'orbit';
export type LogoLoopLabels = 'none' | 'inline' | 'below' | 'hover';

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: LogoLoopDirection;
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  layout?: LogoLoopLayout;
  bend?: number;
  focus?: number;
  magnify?: number;
  tiltX?: number;
  tiltY?: number;
  step?: boolean;
  muted?: number;
  labels?: LogoLoopLabels;
  draggable?: boolean;
  scrollBoost?: number;
  intro?: boolean;
  renderItem?: (item: LogoItem, key: Key) => ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

declare const LogoLoop: (props: LogoLoopProps) => ReactElement;

export { LogoLoop };
export default LogoLoop;