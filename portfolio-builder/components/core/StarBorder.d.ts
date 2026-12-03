import type { CSSProperties, ElementType, ReactNode } from 'react';

export type StarBorderHover = 'lap' | 'brighten' | 'reveal' | 'none';

export interface StarBorderProps {
  /** Element or component to render, for example a, div or a router Link. */
  as?: ElementType;
  children?: ReactNode;
  /** Color of the star and its glow. Defaults to white on dark, ink on light. */
  color?: string;
  /** Color the trail fades into behind the star. Defaults to color. */
  trailColor?: string;
  /** Seconds for one lap around the border. */
  duration?: number;
  /** Which way the star travels. */
  direction?: 'clockwise' | 'counterclockwise';
  /** Stars spaced evenly around the border, 1–6. */
  stars?: number;
  /** Trail length as a share of the border, 0–1. */
  trailLength?: number;
  /** Border width in pixels. */
  thickness?: number;
  /** Corner radius in pixels; past half the height gives a pill. */
  radius?: number;
  /** Bloom around the star and its trail, 0–1. */
  glow?: number;
  /** Twinkling glint at the front of each trail that sheds stardust. */
  sparkle?: boolean;
  /** Lap sends the star around on hover, brighten strengthens the light,
   * reveal hides it until hover/focus, none disables hover behavior. */
  hover?: StarBorderHover;
  /** Pressing sends light racing from the pressed point. */
  clickPulse?: boolean;
  /** Picks the default surface, text, border and star colors. */
  theme?: 'dark' | 'light';
  /** Surface color. Follows the theme when not set. */
  backgroundColor?: string;
  /** Text color. Follows the theme when not set. */
  textColor?: string;
  /** Resting border color. Follows the theme when not set. */
  borderColor?: string;
  className?: string;
  style?: CSSProperties;
  /** Extra attributes (href, onClick, disabled, …) pass through to `as`. */
  [key: string]: unknown;
}

declare const StarBorder: (props: StarBorderProps) => JSX.Element;

export default StarBorder;