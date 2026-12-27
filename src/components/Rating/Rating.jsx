import { useId } from 'react';
import styles from './Rating.module.css';

/**
 * Shows a score as a row of boxes, with a label on the left and the score on the right, such
 * as 6/10. To stack several and line them up, put them in a `RatingGroup`.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] The score, from 0 to `max`. Rounds down to a whole number
 * @param {number} [props.max] The highest score, which is also the number of boxes
 * @param {string} [props.label] Shown on the left, and names the rating for screen readers
 * @param {boolean} [props.blur] Adds a soft glow to the label and full boxes
 */
const Rating = ({
  value = 0,
  max = 10,
  label = 'Rating',
  blur = true,
  className,
  ...rest
}) => {
  const labelId = useId();
  const count = Math.max(Math.floor(max) || 0, 1);
  const score = Math.min(Math.max(Math.floor(value) || 0, 0), count);

  const classes = [styles.Rating, blur && styles.blur, className].filter(Boolean).join(' ');

  return (
    <div
      role="meter"
      aria-labelledby={labelId}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={score}
      aria-valuetext={`${score} out of ${count}`}
      {...rest}
      className={classes}
    >
      <span id={labelId} className={styles.label}>{label}</span>
      <span className={styles.boxes} style={{ '--box-count': count }}>
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className={index < score ? `${styles.box} ${styles.full}` : styles.box} />
        ))}
      </span>
      {/* Always as wide as the highest score, so the rating doesn't change size */}
      <span className={styles.score} style={{ minWidth: `${`${count}/${count}`.length}ch` }}>
        {score}/{count}
      </span>
    </div>
  );
};

export default Rating;
