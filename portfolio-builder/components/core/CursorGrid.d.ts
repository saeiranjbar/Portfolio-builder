import type { CSSProperties, ReactElement, ReactNode } from 'react';

export interface CursorGridProps {
  color?: string;
  gridColor?: string;
  cellSize?: number;
  radius?: number;
  falloff?: 'linear' | 'smooth' | 'sharp';
  highlight?: 'area' | 'cell';
  holdTime?: number;
  fadeDuration?: number;
  lineWidth?: number;
  maxOpacity?: number;
  fillOpacity?: number;
  gridOpacity?: number;
  gridStyle?: 'lines' | 'dashed' | 'dots' | 'crosses';
  cellRadius?: number;
  cellGap?: number;
  spotlight?: number;
  clickPulse?: boolean;
  pulseSpeed?: number;
  ambient?: number;
  edgeFade?: number;
  intro?: boolean;
  lightMode?: boolean;
  dpr?: number | null;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

declare function CursorGrid(props: CursorGridProps): ReactElement;

export default CursorGrid;