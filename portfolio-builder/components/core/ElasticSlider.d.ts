import type { CSSProperties, ReactNode } from 'react';

export interface ElasticSliderProps {
  /** Controlled value. Pair it with onChange. */
  value?: number;
  /** Starting value when uncontrolled. */
  defaultValue?: number;
  /** Lowest value of the range. */
  startingValue?: number;
  /** Highest value of the range. */
  maxValue?: number;
  /** Snaps the value to stepSize increments. */
  isStepped?: boolean;
  /** Size of each step when isStepped is on. */
  stepSize?: number;
  onChange?: (value: number) => void;
  /** Called when a drag, key press or scroll finishes. */
  onChangeEnd?: (value: number) => void;
  /** Direction of the track. Vertical sliders fill from the bottom. */
  orientation?: 'horizontal' | 'vertical';
  /** Icon at the start of the track. Pass null to hide it. */
  leftIcon?: ReactNode;
  /** Icon at the end of the track. Pass null to hide it. */
  rightIcon?: ReactNode;
  /** Puts the icons beside the track, or inside it once it is thick enough. */
  iconPlacement?: 'outside' | 'inside';
  /** Where the value shows. Bubble rides above the fill while the slider is active. */
  valuePosition?: 'top' | 'bubble' | 'inside' | 'none';
  /** Formats the shown value and the value read by screen readers. */
  formatValue?: (value: number) => string;
  /** Marks along the track. True marks every step, or an array of values. */
  ticks?: boolean | number[];
  /** Shows a round handle at the end of the fill. */
  thumb?: boolean;
  /** Value the fill grows from. Set it to the middle for a centered two-way fill. */
  fillFrom?: number;
  /** Track thickness in px at rest. */
  thickness?: number;
  /** Track thickness in px while hovered, focused or dragged. */
  activeThickness?: number;
  /** Corner radius of the track in px. Fully round when left out. */
  radius?: number;
  /** Opacity while idle. The slider brightens to full when active. */
  restOpacity?: number;
  /** Hovering activates the slider. */
  growOnHover?: boolean;
  /** Furthest the track stretches in px when pulled past an end. 0 turns it off. */
  maxStretch?: number;
  /** How much the track wobbles as it springs back, from 0 to 0.95. */
  bounce?: number;
  /** Pressing the track jumps to the pointer. */
  jumpToClick?: boolean;
  /** Lets the scroll wheel change the value. */
  wheel?: boolean;
  /** Color of the empty track. */
  trackColor?: string;
  /** Color of the fill. */
  rangeColor?: string;
  /** Color of the outside icons. */
  iconColor?: string;
  /** Color of icons, values and ticks over the empty track. */
  contentColor?: string;
  /** Color of icons, values and ticks over the fill. Auto picks light or dark. */
  fillContentColor?: string;
  /** Color of the handle. */
  thumbColor?: string;
  /** Turns off interaction and dims the slider. */
  disabled?: boolean;
  /** Accessible name of the slider. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

declare function ElasticSlider(props: ElasticSliderProps): JSX.Element;

export default ElasticSlider;