import type { CSSProperties, ReactElement, ReactNode } from 'react';

export interface PixelSwapProps {
  firstContent: ReactNode;
  secondContent: ReactNode;
  pattern?: string;
  pixelSize?: number;
  gap?: number;
  pixelRadius?: number;
  pixelScale?: number;
  pixelSpin?: number;
  duration?: number;
  pixelDuration?: number;
  randomness?: number;
  bounce?: number;
  trigger?: string;
  intro?: boolean;
  initialActive?: boolean;
  active?: boolean;
  onActiveChange?: (active: boolean) => void;
  onComplete?: (active: boolean) => void;
  aspectRatio?: string;
  className?: string;
  style?: CSSProperties;
}

declare function PixelSwap(props: PixelSwapProps): ReactElement;

export default PixelSwap;