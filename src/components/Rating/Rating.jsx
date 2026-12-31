import { forwardRef, useId } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import styles from './Rating.module.css';

/* The class for how full a box is: all of it, half of it or none */
const getFillClass = (index, score) => {
  if (index + 1 <= score) return styles['Rating__box--full'];
  if (index < score) return styles['Rating__box--half'];
  return undefined;
};

/**
 * Shows a score as a row of boxes, with a title on the left and the score on the right, such
 * as 6/10. To stack several and line them up, put them in a `RatingGroup`.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] The score, from 0 to `max`, in halves such as 3.5. Rounds down to the nearest half
 * @param {number} [props.max] The highest score, which is also the number of boxes
 * @param {string} [props.title] Shown on the left
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {boolean} [props.blur] Adds a soft glow to the title and full boxes
 * @param {string} [props.id] Id of the rating, for targeting it in tests, styles or scripts
 */
const Rating = ({
  value = 0,
  max = 10,
  title,
  accessibleLabel,
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const count = Math.max(Math.floor(max) || 0, 1);
  const score = Math.min(Math.max(Math.floor(value * 2) / 2 || 0, 0), count);

  useNameWarning('Rating', { title, accessibleLabel }, rest);

  const classes = [styles.Rating, blur && styles['Rating--blur'], className].filter(Boolean).join(' ');

  return (
    <div
      role="meter"
      aria-label={accessibleLabel}
      aria-labelledby={title && !accessibleLabel ? titleId : undefined}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={score}
      aria-valuetext={`${score} out of ${count}`}
      {...rest}
      ref={ref}
      className={classes}
    >
      {title && <span id={titleId} className={styles.Rating__label}>{title}</span>}
      <span className={styles.Rating__boxes} style={{ '--box-count': count }}>
        {Array.from({ length: count }, (_, index) => (
          <span
            key={index}
            className={[styles.Rating__box, getFillClass(index, score)].filter(Boolean).join(' ')}
          />
        ))}
      </span>
      {/* At least as wide as the highest score, so whole scores never change its size */}
      <span className={styles.Rating__score} style={{ minWidth: `${`${count}/${count}`.length}ch` }}>
        {score}/{count}
      </span>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Rating);
