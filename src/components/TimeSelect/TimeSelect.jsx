import { forwardRef } from 'react';
import SelectField from '../SingleSelect/SelectField';
import TimeDigits from './TimeDigits';
import { getTimeOptions, toOptionValue } from './times';
import styles from './TimeSelect.module.css';

/**
 * A field for choosing a time from a menu, which shows it in glowing digits like a `DigitalReadout`. It
 * works like `SingleSelect`, but makes its own options. Give it a `title`, or an `accessibleLabel` if
 * there's no visible text. Also accepts all native `<button>`
 * attributes, such as `disabled` and `name`. `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {'digital' | 'standard'} [props.variant] How the field shows the time: in glowing digits, like `DigitalReadout`, or as plain text, to match `TextInput` and `SingleSelect`
 * @param {number} [props.step] Minutes between each time, such as 1, 30 or 60. 15 by default
 * @param {string} [props.start] The first time in the menu, as 24-hour text such as '09:00'. '07:00' by default
 * @param {string} [props.end] The last time there can be, such as '17:00'. Goes past midnight if it's earlier than `start`. A whole day by default
 * @param {(string | { from: string, to: string })[]} [props.exclude] Times to leave out. Each is one time, such as '12:00', or a range, such as `{ from: '12:00', to: '13:00' }`. A range includes `from` but not `to`
 * @param {boolean} [props.showExcluded] Shows the excluded times dimmed, instead of leaving them out. They still can't be chosen
 * @param {12 | 24} [props.hourFormat] Shows times as 1:00 pm (12) or 13:00 (24). Doesn't change the value
 * @param {string} [props.value] The chosen time, if your app keeps track of it, as 24-hour text such as '13:00'. Update it in `onChange`. Use '' for none
 * @param {string} [props.defaultValue] The time it starts with, if the field keeps track of it. None by default
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs when a different time is chosen. Its value is `event.target.value`, as 24-hour text such as '13:00'
 * @param {string} [props.placeholder] Shown until a time is chosen. For 'digital', the field shows --:--, and only screen readers get this
 * @param {import('react').ReactNode} [props.title] Says what the field is for, shown above it. Clicking it goes to the field
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title` or `<label>`
 * @param {import('react').ReactNode} [props.instructions] More help for choosing, shown between the title and the field
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the text and field. Each is the same height as a TextInput or Button of that size
 * @param {number | string} [props.width] A fixed width in pixels, such as 300, or a percentage of the space around it, such as '50%'. Just wide enough for its times by default
 * @param {boolean} [props.prompt] Shows a > before the time, like a command line. Only on by default for 'standard'
 * @param {boolean} [props.required] Stops a form being sent until a time is chosen
 * @param {import('react').ReactNode} [props.error] Says what's wrong with the choice, shown in a striped row attached under the field. Screen readers announce it when it appears. Use `true` to show only the stripes, such as when the message is somewhere else
 * @param {boolean} [props.blur] Adds a soft glow to the text, border and menu
 * @param {boolean} [props.sound] Plays a click when the menu opens and a time is chosen, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the field itself, for a `<label htmlFor>`, tests, styles or scripts. Made for you if you don't set one
 */
const TimeSelect = ({
  variant = 'digital',
  step = 15,
  start = '07:00',
  end,
  exclude = [],
  showExcluded = false,
  hourFormat = 12,
  value,
  defaultValue,
  placeholder = 'Select a time',
  prompt = variant === 'standard',
  width,
  className,
  style,
  ...rest
}, ref) => {
  const is24Hour = Number(hourFormat) === 24;
  const classes = [
    styles.TimeSelect,
    styles[`TimeSelect--${variant}`],
    is24Hour && styles['TimeSelect--hours24'],
    prompt && styles['TimeSelect--prompt'],
    !(width || style?.width) && styles['TimeSelect--fit'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Has room for the longest time, such as 12:45 pm, and for the placeholder when it's shown
  const characters = Math.max(is24Hour ? 5 : 8, placeholder.length);

  return (
    <SelectField
      {...rest}
      ref={ref}
      component="TimeSelect"
      width={width}
      className={classes}
      style={variant === 'digital' ? style : { '--characters': characters, ...style }}
      options={getTimeOptions({ step, start, end, exclude, showExcluded, hourFormat })}
      value={toOptionValue(value)}
      defaultValue={toOptionValue(defaultValue)}
      placeholder={placeholder}
      prompt={prompt}
      Chosen={variant === 'digital' ? TimeDigits : undefined}
    />
  );
};

export default /* @__PURE__ */ forwardRef(TimeSelect);
