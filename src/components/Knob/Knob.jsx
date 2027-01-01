import { forwardRef, useEffect, useId, useRef } from 'react';
import { getFraction } from '../../helpers/progress';
import { useNameWarning } from '../../helpers/useNameWarning';
import { useRangeValue } from '../../helpers/useRangeValue';
import { useSound } from '../../sounds/useSound';
import { listenForScroll, startDrag } from './turnKnob';
import styles from './Knob.module.css';

/* Three quarters of a circle, clockwise from the lower left. Its length counts as 1. */
const RING_PATH = 'M11.6 48.4A26 26 0 1 1 48.4 48.4';
const TURN_DEGREES = 270;

/* It clicks at these fixed positions, so turning it faster makes it click faster, like a real dial */
const NOTCHES = 25;

/**
 * A round control, like a volume knob on an amplifier. Scroll over it, drag up or down, or use the
 * arrow keys. The `title` and value are under it. Give it a `title`, or an `accessibleLabel` if
 * there's no visible text. Also accepts all native `<input>` attributes, such as `disabled` and `name`.
 * `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Says what the knob is for, shown under it
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {number} [props.value] The value, if your app keeps track of it. Update it in `onChange`
 * @param {number} [props.defaultValue] The starting value, if the knob keeps track of it. The same as `min` by default
 * @param {number} [props.min] Value when it's turned all the way left
 * @param {number} [props.max] Value when it's turned all the way right
 * @param {number} [props.step] The smallest change in value. 1 by default
 * @param {string} [props.unit] Shown right after the value, such as '%'. Start it with a space to leave a gap, such as ' dB'
 * @param {(value: number) => string} [props.formatValue] Returns the text to show for a value, instead of the number and `unit`. Screen readers read it too
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs as the knob turns. The new value is `event.target.valueAsNumber`
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the knob
 * @param {boolean} [props.scroll] Lets people turn it by scrolling over it. The page doesn't scroll while they do
 * @param {boolean} [props.blur] Adds a soft glow to the ring and value
 * @param {boolean} [props.sound] Plays a sound at each of 25 notches as the knob turns, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the `<input>` itself, for tests, styles or scripts. Made for you if you don't set one
 */
const Knob = ({
  title,
  accessibleLabel,
  value,
  defaultValue,
  min = 0,
  max = 100,
  unit,
  formatValue,
  onChange,
  size = 'medium',
  scroll = true,
  blur = true,
  sound = true,
  id,
  className,
  style,
  ...rest
}, ref) => {
  const dialRef = useRef(null);
  const ownId = useId();
  const inputId = id ?? ownId;
  const playSound = useSound(sound);
  const { shownValue, level, valueText, valueLength, handleChange } = useRangeValue({
    inputId,
    value,
    defaultValue,
    min,
    max,
    unit,
    formatValue,
    onChange: (event) => {
      const getNotch = (number) => Math.round(getFraction(number - min, max - min) * NOTCHES);
      if (getNotch(event.target.valueAsNumber) !== getNotch(shownValue)) playSound('turn');
      onChange?.(event);
    },
  });

  useEffect(() => (scroll ? listenForScroll(dialRef.current) : undefined), [scroll]);

  useNameWarning('Knob', { title, accessibleLabel }, rest, inputId);

  const classes = [styles.Knob, styles[`Knob--${size}`], blur && styles['Knob--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={{ ...style, '--value-length': valueLength }}>
      <div
        ref={dialRef}
        className={styles.Knob__dial}
        onPointerDown={startDrag}
        // Otherwise pressing the dial would take focus away from the input
        onMouseDown={(event) => event.preventDefault()}
      >
        {/* Can't be seen, but handles the keyboard, forms and screen readers */}
        <input
          aria-label={accessibleLabel}
          aria-valuetext={valueText}
          {...rest}
          ref={ref}
          type="range"
          id={inputId}
          min={min}
          max={max}
          value={shownValue}
          onChange={handleChange}
          className={styles.Knob__input}
        />
        <svg className={styles.Knob__drawing} viewBox="0 0 60 60" aria-hidden="true">
          <path className={styles.Knob__ring} d={RING_PATH} />
          {level > 0 && (
            <path
              className={`${styles.Knob__ring} ${styles['Knob__ring--filled']}`}
              d={RING_PATH}
              pathLength="1"
              strokeDasharray={`${level} 2`}
            />
          )}
          <circle className={styles.Knob__cap} cx="30" cy="30" r="19" />
          <path
            className={styles.Knob__pointer}
            d="M30 25V13"
            transform={`rotate(${(level - 0.5) * TURN_DEGREES} 30 30)`}
          />
        </svg>
      </div>
      {title && <label htmlFor={inputId} className={styles.Knob__label}>{title}</label>}
      {/* Screen readers get this from the input instead */}
      <span className={styles.Knob__value} aria-hidden="true">{valueText}</span>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Knob);
