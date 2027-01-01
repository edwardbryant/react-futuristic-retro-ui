import { forwardRef } from 'react';
import Fader from './Fader';

/**
 * A slider that moves left and right, like a crossfader on a mixing desk. The `title` and value are
 * above it. Fills the width it's given. Give it a `title`, or an `accessibleLabel` if there's no
 * visible text. Also accepts all native `<input>` attributes, such as `disabled` and `name`.
 * `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Says what the fader is for, shown above it
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {number} [props.value] The value, if your app keeps track of it. Update it in `onChange`
 * @param {number} [props.defaultValue] The starting value, if the fader keeps track of it. The same as `min` by default
 * @param {number} [props.min] Value at the left
 * @param {number} [props.max] Value at the right
 * @param {number} [props.step] The smallest change in value. 1 by default
 * @param {string} [props.unit] Shown right after the value, such as '%'. Start it with a space to leave a gap, such as ' dB'
 * @param {(value: number) => string} [props.formatValue] Returns the text to show for a value, instead of the number and `unit`. Screen readers read it too
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs as the fader moves. The new value is `event.target.valueAsNumber`
 * @param {boolean} [props.blur] Adds a soft glow to the track and handle
 * @param {boolean} [props.sound] Plays a sound as the handle moves, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the `<input>` itself, for tests, styles or scripts. Made for you if you don't set one
 */
const FaderHorizontal = (props, ref) => <Fader {...props} ref={ref} orientation="horizontal" />;

export default /* @__PURE__ */ forwardRef(FaderHorizontal);
