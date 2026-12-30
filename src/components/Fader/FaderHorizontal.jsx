import { forwardRef } from 'react';
import Fader from './Fader';

/**
 * A slider that moves left and right, like a crossfader on a mixing desk. The `label` and value are
 * above it. Fills the width it's given. Give it a `label`, or an `aria-label` if there's no visible
 * one. Also accepts all native `<input>` attributes, such as `disabled` and `name`. `className` and
 * `style` go on the box around it.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.label] Says what the fader is for, shown above it
 * @param {number} [props.value] The value, if your app keeps track of it. Update it in `onChange`
 * @param {number} [props.defaultValue] The starting value, if the fader keeps track of it. The same as `min` by default
 * @param {number} [props.min] Value at the left
 * @param {number} [props.max] Value at the right
 * @param {number} [props.step] The smallest change in value. 1 by default
 * @param {string} [props.unit] Shown right after the value, such as '%'. Start it with a space to leave a gap, such as ' dB'
 * @param {(value: number) => string} [props.formatValue] Returns the text to show for a value, instead of the number and `unit`. Screen readers read it too
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs as the fader moves. The new value is `event.target.valueAsNumber`
 * @param {boolean} [props.blur] Adds a soft glow to the track and handle
 * @param {string} [props.id] Id of the `<input>` itself, for its label's `htmlFor`, tests, styles or scripts. Made for you if you don't set one
 */
const FaderHorizontal = (props, ref) => <Fader {...props} ref={ref} orientation="horizontal" />;

export default /* @__PURE__ */ forwardRef(FaderHorizontal);
