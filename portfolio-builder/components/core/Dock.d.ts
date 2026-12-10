import type { CSSProperties, ReactElement, ReactNode } from 'react';

export interface DockMenuItemData {
  label?: ReactNode;
  onClick?: () => void;
  icon?: ReactNode;
  /** Set to render the row as a checkbox menu item. */
  checked?: boolean;
  disabled?: boolean;
  /** Right-aligned hint text, e.g. "⌘N". */
  shortcut?: ReactNode;
  /** Child rows — the row opens a submenu on hover/ArrowRight. */
  items?: DockMenuItemData[];
  /** Render a divider instead of a row. */
  separator?: boolean;
}

export interface DockItemData {
  /** Icon rendered inside the tile; sized by font-size (use em-based icons). */
  icon?: ReactNode;
  label?: string;
  className?: string;
  /** Marks the item as an open app — shows the active dot. */
  active?: boolean;
  /** Notification badge: a number, text, or true for a plain dot. */
  badge?: number | string | true;
  onClick?: () => void;
  /** Context menu rows for right click / long press / menu key. */
  menu?: DockMenuItemData[];
  /** Render a divider instead of an item. */
  separator?: boolean;
}

export interface DockSpring {
  mass?: number;
  stiffness?: number;
  damping?: number;
}

export interface DockProps {
  items?: DockItemData[];
  position?: 'bottom' | 'top' | 'left' | 'right';
  theme?: 'dark' | 'light';
  /** Icon size at rest in px. */
  baseItemSize?: number;
  /** Icon size under the pointer in px; equal to baseItemSize to disable magnifying. */
  magnification?: number;
  /** Falloff radius of the magnifying effect in px. */
  distance?: number;
  /** Thickness of the dock bar in px. */
  panelHeight?: number;
  gap?: number;
  /** Corner rounding of tiles and bar, 0 square to 1 circle. */
  roundness?: number;
  spring?: DockSpring;
  /** macOS-style hop when an item is clicked. */
  bounce?: boolean;
  /** Slide the dock off its edge until the pointer nears that edge. */
  autoHide?: boolean;
  tiles?: boolean;
  showLabels?: boolean;
  showIndicators?: boolean;
  showBadges?: boolean;
  badgeColor?: string;
  accentColor?: string;
  className?: string;
  style?: CSSProperties;
}

declare function Dock(props: DockProps): ReactElement;

export default Dock;