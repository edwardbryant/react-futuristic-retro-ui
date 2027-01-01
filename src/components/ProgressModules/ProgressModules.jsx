import { forwardRef, useId, useMemo } from 'react';
import { getFraction, getWholePart } from '../../helpers/progress';
import { useNameWarning } from '../../helpers/useNameWarning';
import { useProgressSound } from '../../sounds/useProgressSound';
import { getBlinks, getFillOrder } from './modulePattern';
import styles from './ProgressModules.module.css';

/**
 * Shows progress as a grid of squares that fill in a scattered order, with a title and percentage.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] Progress so far, from 0 to `max`
 * @param {number} [props.max] The value that counts as complete
 * @param {string} [props.title] Shown above the squares
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {number} [props.columns] Number of squares across. They grow to fill the width
 * @param {number} [props.rows] Number of squares down
 * @param {boolean} [props.blink] Makes some of the full squares brighten now and then
 * @param {boolean} [props.blur] Adds a soft glow to the squares
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the progress bar, for targeting it in tests, styles or scripts
 */
const ProgressModules = ({
  value = 0,
  max = 100,
  title,
  accessibleLabel,
  columns = 32,
  rows = 4,
  blink = true,
  blur = true,
  sound = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const count = columns * rows;
  const fillOrder = useMemo(() => getFillOrder(count), [count]);
  const blinks = useMemo(() => getBlinks(count), [count]);

  const fraction = getFraction(value, max);
  const percent = getWholePart(fraction, 100);
  const filled = getWholePart(fraction, count);

  useProgressSound(filled, count, { enabled: sound, complete: 'airlock' });

  useNameWarning('ProgressModules', { title, accessibleLabel }, rest);

  const classes = [styles.ProgressModules, blur && styles['ProgressModules--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      role="progressbar"
      aria-label={accessibleLabel}
      aria-labelledby={title && !accessibleLabel ? titleId : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      {...rest}
      ref={ref}
      className={classes}
    >
      <div className={styles.ProgressModules__header}>
        {title && <span id={titleId}>{title}</span>}
        <span className={styles.ProgressModules__percent}>{percent}%</span>
      </div>
      <div className={styles.ProgressModules__squares} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {fillOrder.map((place, index) => {
          const isFull = place < filled;
          const blinkStyle = isFull && blink ? blinks[index] : undefined;
          const squareClasses = [
            styles.ProgressModules__square,
            isFull && styles['ProgressModules__square--full'],
            blinkStyle && styles['ProgressModules__square--blinking'],
          ]
            .filter(Boolean)
            .join(' ');

          return <span key={index} className={squareClasses} style={blinkStyle} />;
        })}
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(ProgressModules);
