import { forwardRef } from 'react';
import SelectField from './SelectField';

/**
 * A field for choosing one option from a menu, which opens when it's clicked. Matches TextInput. Give
 * it a `title`, or an `accessibleLabel` if there's no visible text. Also accepts all native `<button>`
 * attributes, such as `disabled` and `name`. `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {(string | number | { value: string | number, label?: string, disabled?: boolean })[]} props.options The choices, in order. Use an object if the text to show is different from the value, or to stop one being chosen
 * @param {string | number} [props.value] Value of the chosen option, if your app keeps track of it. Update it in `onChange`. Use '' for none
 * @param {string | number} [props.defaultValue] Value of the option it starts with, if the field keeps track of it. None by default
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs when a different option is chosen. Its value is `event.target.value`, which is always text
 * @param {string} [props.placeholder] Shown until an option is chosen
 * @param {import('react').ReactNode} [props.title] Says what the field is for, shown above it. Clicking it goes to the field
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title` or `<label>`
 * @param {import('react').ReactNode} [props.instructions] More help for choosing, shown between the title and the field
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the text and field. Each is the same height as a TextInput or Button of that size
 * @param {number | string} [props.width] A fixed width in pixels, such as 300, or a percentage of the space around it, such as '50%'. 320 pixels by default, and never wider than that space
 * @param {boolean} [props.prompt] Shows a > before the text, like a command line
 * @param {boolean} [props.required] Stops a form being sent until an option is chosen
 * @param {import('react').ReactNode} [props.error] Says what's wrong with the choice, shown in a striped row attached under the field. Screen readers announce it when it appears. Use `true` to show only the stripes, such as when the message is somewhere else
 * @param {boolean} [props.blur] Adds a soft glow to the text, border and menu
 * @param {boolean} [props.sound] Plays a click when the menu opens and an option is chosen, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the field itself, for a `<label htmlFor>`, tests, styles or scripts. Made for you if you don't set one
 */
const SingleSelect = (props, ref) => <SelectField {...props} ref={ref} component="SingleSelect" />;

export default /* @__PURE__ */ forwardRef(SingleSelect);
