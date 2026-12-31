import { forwardRef, useId } from 'react';
import { getFraction } from '../../helpers/progress';
import { isPast } from '../../helpers/thresholds';
import { ChevronRightIcon, WarningIcon } from '../../icons';
import PulsatingText from '../PulsatingText/PulsatingText';
import styles from './Meter.module.css';

/* The most serious level that the value has reached, if any */
const getLevel = (value, limits) => {
  const passed = limits.filter((limit) => isPast(value, limit));
  if (passed.length === 0) return undefined;
  return passed.some(({ type }) => type === 'urgent') ? 'urgent' : 'warning';
};

/**
 * Shows a reading that goes up and down, such as fuel or temperature, as a label, a bar and the
 * value. Its thresholds are marked on the bar, and it stands out more once the value passes one. For
 * a task that finishes, use ProgressBasic. Screen readers don't announce it when it changes, so show
 * an AlertBanner too if people need to act right away. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] The reading
 * @param {number} [props.min] Value at the left end of the bar
 * @param {number} [props.max] Value at the right end of the bar
 * @param {string} [props.label] Shown before the bar, and names the meter for screen readers
 * @param {number | string} [props.labelWidth] Width of the label including its icon, in pixels or as a CSS length. Set the same width on each one in a stack to line up their bars. Grows to fit a longer label. The label's own width by default
 * @param {string} [props.unit] Shown right after the value, such as '%'. Start it with a space to leave a gap, such as ' kPa'
 * @param {(number | { value: number, warn?: 'above' | 'below', type?: 'warning' | 'urgent' })[]} [props.thresholds] Marks on the bar at these values. With `warn`, the meter changes while the value is on that side. `type` is how serious that is, and is 'warning' by default
 * @param {boolean} [props.blur] Adds a soft glow to the bar, and to the label and border when it's urgent
 * @param {string} [props.id] Id of the meter, for targeting it in tests, styles or scripts
 */
const Meter = ({
  value = 0,
  min = 0,
  max = 100,
  label = 'Level',
  labelWidth,
  unit = '',
  thresholds = [],
  blur = true,
  className,
  style,
  ...rest
}, ref) => {
  const labelId = useId();
  const limits = thresholds.map((item) => (typeof item === 'number' ? { value: item } : item));
  const level = getLevel(value, limits);
  const Icon = level ? WarningIcon : ChevronRightIcon;
  const getPosition = (number) => `${getFraction(number - min, max - min) * 100}%`;
  const valueText = `${value}${unit}`;

  // Wide enough for either end of the scale, so the bar doesn't change size with the value
  const valueLength = Math.max(...[min, max, value].map((number) => `${number}${unit}`.length));

  const classes = [styles.Meter, level && styles[`Meter--${level}`], blur && styles['Meter--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      role="meter"
      aria-labelledby={labelId}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.min(Math.max(value, min), max)}
      aria-valuetext={level ? `${valueText}, ${level}` : valueText}
      {...rest}
      ref={ref}
      className={classes}
      style={{ ...style, '--level': getPosition(value), '--value-length': valueLength }}
    >
      <span className={styles.Meter__label} style={{ flexBasis: labelWidth }}>
        <Icon className={styles.Meter__icon} width={16} height={16} />
        <span id={labelId}>
          {level === 'urgent' ? <PulsatingText blur={blur}>{label}</PulsatingText> : label}
        </span>
      </span>
      <div className={styles.Meter__bar} aria-hidden="true">
        <div className={styles.Meter__track}>
          <div className={styles.Meter__fill} />
          {limits
            .filter((limit) => limit.value >= min && limit.value <= max)
            .map((limit) => (
              <span
                key={`${limit.value}-${limit.warn}-${limit.type}`}
                className={styles.Meter__mark}
                style={{ left: getPosition(limit.value) }}
              />
            ))}
        </div>
      </div>
      <span className={styles.Meter__value}>
        <span className={styles.Meter__valueText}>{valueText}</span>
      </span>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Meter);
