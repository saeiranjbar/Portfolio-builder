import type { CSSProperties, KeyboardEvent, MouseEvent, ReactElement, ReactNode } from 'react';

export interface TiltedCardLayerProps {
  /** How far the layer floats above the card face, in px. Negative sinks behind. */
  depth?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export declare function TiltedCardLayer(props: TiltedCardLayerProps): ReactElement;

export interface TiltedCardProps {
  imageSrc?: string;
  altText?: string;
  /** Text in the small tag that follows the cursor and swings as it moves. */
  captionText?: string;
  containerHeight?: number | string;
  containerWidth?: number | string;
  imageHeight?: number | string;
  imageWidth?: number | string;
  scaleOnHover?: number;
  rotateAmplitude?: number;
  showTooltip?: boolean;
  overlayContent?: ReactNode;
  displayOverlayContent?: boolean;
  overlayDepth?: number;
  children?: ReactNode;
  backContent?: ReactNode;
  flipOnClick?: boolean;
  /** Leave unset to let clicks flip the card. */
  flipped?: boolean;
  onFlip?: (flipped: boolean) => void;
  radius?: number | string;
  perspective?: number | string;
  /** 0 snaps to the cursor, 1 glides with a soft bounce. */
  smoothness?: number;
  glare?: number;
  glareColor?: string;
  shadow?: number;
  parallax?: number;
  axis?: 'both' | 'horizontal' | 'vertical';
  reverse?: boolean;
  trackWindow?: boolean;
  floating?: boolean;
  gyroscope?: boolean;
  intro?: boolean;
  introDelay?: number;
  onClick?: (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => void;
  className?: string;
  style?: CSSProperties;
}

declare function TiltedCard(props: TiltedCardProps): ReactElement;

export default TiltedCard;