export interface CometDialChangeEndDetail {
  /** Release velocity in value units per second. */
  velocity: number;
  /** The spring ring-down the release earned. */
  bounce: number;
}

export interface CometDialProps {
  /** Controlled value. A change from outside launches the reading on the tap spring. */
  value?: number;
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** Snapping grid, and the keyboard nudge. */
  step?: number;
  /** Suffix after the figure. Empty hides it. */
  unit?: string;
  /** Accessible name of the slider. */
  label?: string;
  /** The lit arc, the bead and the comet. */
  accent?: string;
  /** The track and the readout. */
  ink?: string;
  /** Diameter in pixels. Everything inside scales with it. */
  size?: number;
  /** Degrees the arc covers, with the gap centred at the bottom. */
  sweep?: number;
  /** Stroke width of the track and the arc. The bead follows it. */
  thickness?: number;
  /** How quickly the reading arrives, 0 to 100. */
  speed?: number;
  /** Ring-down after a tap. 0 stops dead. */
  tapBounce?: number;
  /** Ring-down after a full-speed flick. */
  flickBounce?: number;
  /** How far a flick carries the reading past where you let go. */
  momentum?: number;
  /** Degrees of trail behind the bead at full speed. */
  cometReach?: number;
  /** Extra stroke width at the head of the trail at full speed. */
  cometWidth?: number;
  /** Dims the dial and ignores input. */
  disabled?: boolean;
  /** Called on every snapped change, including during a drag. */
  onChange?: (value: number) => void;
  /** Called on release and on a key, with the release velocity and the bounce it earned. */
  onChangeEnd?: (value: number, detail: CometDialChangeEndDetail) => void;
  className?: string;
}

export default function CometDial(props: CometDialProps): JSX.Element;