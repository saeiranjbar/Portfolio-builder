import * as React from 'react';

export type DepthTiltDirectionProp = 'left' | 'right';

export interface DepthCarouselItem {
  image: string;
  alt?: string;
}

export interface DepthCarouselProps {
  items?: Array<string | DepthCarouselItem>;
  cardWidth?: number;
  cardHeight?: number;
  radius?: number;
  tint?: string;
  depth?: number;
  spread?: number;
  tilt?: number;
  tiltDirection?: DepthTiltDirectionProp;
  perspective?: number;
  visibleCards?: number;
  falloff?: number;
  blur?: number;
  duration?: number;
  ease?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  loop?: boolean;
  showControls?: boolean;
  showIndicators?: boolean;
  onChange?: (index: number, item: DepthCarouselItem) => void;
  className?: string;
}

declare const DepthCarousel: React.FC<DepthCarouselProps>;

export default DepthCarousel;