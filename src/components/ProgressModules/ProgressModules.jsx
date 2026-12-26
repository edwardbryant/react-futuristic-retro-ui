import { useContext, useEffect, useId, useMemo, useRef } from 'react';
import { SoundContext } from '../../sounds/SoundContext';
import { getBlinks, getFillOrder } from './modulePattern';
import styles from './ProgressModules.module.css';

/* Rounds down, so nothing looks complete early. The tiny extra stops 0.29 * 100 becoming 28. */
const getWholePart = (fraction, total) => Math.floor(fraction * total + 1e-9);

/**
 * Shows progress as a grid of squares that fill in a scattered order, with a label and percentage.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] Progress so far, from 0 to `max`
 * @param {number} [props.max] The value that counts as complete
 * @param {string} [props.label] Shown above the squares, and names the progress bar for screen readers
 * @param {number} [props.columns] Number of squares across. They grow to fill the width
 * @param {number} [props.rows] Number of squares down
 * @param {boolean} [props.blink] Makes some of the full squares brighten now and then
 * @param {boolean} [props.blur] Adds a soft glow to the squares
 */
const ProgressModules = ({
  value = 0,
  max = 100,
  label = 'Modules',
  columns = 32,
  rows = 4,
  blink = true,
  blur = true,
  className,
  ...rest
}) => {
  const labelId = useId();
  const count = columns * rows;
  const fillOrder = useMemo(() => getFillOrder(count), [count]);
  const blinks = useMemo(() => getBlinks(count), [count]);

  const fraction = max > 0 ? Math.min(Math.max(value / max, 0), 1) || 0 : 0;
  const percent = getWholePart(fraction, 100);
  const filled = getWholePart(fraction, count);

  const playSound = useContext(SoundContext);
  const previousRef = useRef({ filled, count });

  // Silent when it first appears, moves back or changes size
  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = { filled, count };
    if (count !== previous.count || filled <= previous.filled) return;
    playSound(filled === count ? 'complete' : 'progress');
  }, [filled, count, playSound]);

  const classes = [styles.ProgressModules, blur && styles.blur, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      role="progressbar"
      aria-labelledby={labelId}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      {...rest}
      className={classes}
    >
      <div className={styles.header}>
        <span id={labelId}>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className={styles.squares} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {fillOrder.map((place, index) => {
          const isFull = place < filled;
          const blinkStyle = isFull && blink ? blinks[index] : undefined;
          const squareClasses = [
            styles.square,
            isFull && styles.full,
            blinkStyle && styles.blinking,
          ]
            .filter(Boolean)
            .join(' ');

          return <span key={index} className={squareClasses} style={blinkStyle} />;
        })}
      </div>
    </div>
  );
};

export default ProgressModules;
