import * as React from 'react';

export type AccordionTriggerProp = 'hover' | 'click';
export type AccordionOrientationProp = 'horizontal' | 'vertical';

export interface AccordionGalleryItem {
  image: string;
  label?: string;
  link?: string;
  alt?: string;
}

export interface AccordionGalleryProps {
  items?: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: AccordionOrientationProp;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: AccordionTriggerProp;
  showLabels?: boolean;
  grayscale?: boolean;
  className?: string;
}

declare const AccordionGallery: React.FC<AccordionGalleryProps>;

export default AccordionGallery;