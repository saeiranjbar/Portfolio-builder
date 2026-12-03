export interface SloshGaugeProps {
  /** The level, 0 to 100, controlled. Every change launches the liquid toward it. */
  value?: number;
  /** The starting level when uncontrolled. */
  defaultValue?: number;
  /** The integer level on press, on each change while dragging, and on keys. Interactive only. */
  onChange?: (value: number) => void;
  /** Press or drag the tank to set the level, arrows to step. */
  interactive?: boolean;
  /** A readout whose colour flips at the surface. */
  showValue?: boolean;
  /** Dimmed and inert. Value changes still animate. */
  disabled?: boolean;
  /** The liquid. The readout over it picks dark or light by itself. */
  liquidColor?: string;
  /** The tank. */
  glassColor?: string;
  width?: number;
  height?: number;
  /** Corner radius in px, capped at half the smaller side. */
  radius?: number;
  /** Lines etched on the right of the glass. 0 hides them. */
  ticks?: number;
  /** 0 is a rigid gauge. Higher is slower to answer, longer to settle, and overshoots more. */
  viscosity?: number;
  /** How far the surface leans per unit of speed. 0 keeps it flat. */
  tilt?: number;
  /** How much of a slam the top and bottom give back. 0 swallows it, 0.8 nearly bounces. */
  splash?: number;
  /** Readout suffix. */
  unit?: string;
  /** Accessible name of the meter or slider. */
  ariaLabel?: string;
  className?: string;
}

export default function SloshGauge(props: SloshGaugeProps): JSX.Element;