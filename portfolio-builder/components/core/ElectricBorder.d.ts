import type { CSSProperties, ReactNode } from 'react';

export interface ElectricBorderProps {
  /** Content wrapped by the electric border. */
  children: ReactNode;
  /** Color of the current. The strands burn whiter at their core. */
  color?: string;
  /** Color of the glow around the strands. Defaults to `color`. */
  glowColor?: string;
  /** How fast the current crackles and moves. */
  speed?: number;
  /** How jagged the strands are, 0-2. */
  chaos?: number;
  /** How far the strands wander from the edge, 0-2. */
  spread?: number;
  /** Thickness of the strands, in px. */
  thickness?: number;
  /** Number of strands running along the edge, 1-6. */
  strands?: number;
  /** Strength of the glow around the border. */
  glow?: number;
  /** Overall brightness of the current. */
  intensity?: number;
  /** How often sparks leap off the border. 0 turns them off. */
  arcs?: number;
  /** How much the current flickers, 0-1. */
  flicker?: number;
  /** Corner radius of the border, in px. Match it to your content. */
  borderRadius?: number;
  /** Moves the border outward from the edge of the content, in px. */
  offset?: number;
  /** Powers the border on or off. Turning it on re-runs the intro race. */
  active?: boolean;
  /** The current races around the edge from the top when the border mounts. */
  intro?: boolean;
  /** The current surges near the cursor; clicks send a jolt around the edge. */
  interactive?: boolean;
  /** Size of the area around the cursor where the current surges, in px. */
  cursorRadius?: number;
  /** Glowing light for dark pages, or crisp ink with a white core for light ones. */
  theme?: 'dark' | 'light';
  /** Extra class names for the wrapper. */
  className?: string;
  /** Inline styles for the wrapper. */
  style?: CSSProperties;
}

declare const ElectricBorder: (props: ElectricBorderProps) => JSX.Element;

export default ElectricBorder;