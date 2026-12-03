import type { CSSProperties, ReactNode } from 'react';

export interface GlassIconsItem {
  id?: string | number;
  /** The glyph rendered inside the tile (a React node). */
  icon?: ReactNode;
  /** Label shown under (or over, on hover) the tile. */
  label?: string;
  /** When set, the tile renders as an anchor. */
  href?: string;
  target?: string;
  onClick?: () => void;
  /** One of the preset names (blue, purple, red, indigo, orange, green, teal, pink, graphite, silver) or any CSS color. */
  color?: string;
  className?: string;
}

export interface GlassIconsProps {
  items?: GlassIconsItem[];
  /** Tile size in px. */
  size?: number;
  /** Space between tiles in px. */
  gap?: number;
  /** Tiles per row. Defaults to the item count when <= 0. */
  columns?: number;
  /** Corner roundness of the tiles, 0–1. */
  roundness?: number;
  /** How strongly the tile bends what sits behind it, 0–1.5. */
  refraction?: number;
  /** Bevel width of the glass edge, 0–1. */
  bevel?: number;
  /** RGB splitting of the refraction, 0–1. */
  dispersion?: number;
  /** Frosted blur inside the glass, 0–1. */
  frost?: number;
  /** Strength of the moving shine on the bevel, 0–1. */
  shine?: number;
  /** Tint color of the glass. */
  tint?: string;
  /** Opacity of the tint, 0–1. */
  tintOpacity?: number;
  /** Glyph color. Defaults per theme and plate mode. */
  iconColor?: string;
  /** The plate behind each glass tile. */
  plate?: 'tilt' | 'offset' | 'circle' | 'none';
  /** Plate tilt in degrees. */
  tilt?: number;
  /** How far the plate peeks out from under the glass, 0–1. */
  spread?: number;
  /** Hover motion of the tile. */
  hover?: 'lift' | 'float' | 'press' | 'none';
  /** How much the glass shifts under the cursor, 0–1. */
  parallax?: number;
  /** When labels show. */
  labels?: 'hover' | 'always' | 'none';
  /** Tiles settle in on mount. */
  intro?: boolean;
  /** Color theme. */
  theme?: 'dark' | 'light';
  className?: string;
  style?: CSSProperties;
}

declare function GlassIcons(props: GlassIconsProps): JSX.Element;

export default GlassIcons;