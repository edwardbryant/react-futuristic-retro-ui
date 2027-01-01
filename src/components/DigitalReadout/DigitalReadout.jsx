import { forwardRef, useId } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { HEIGHT, drawText, getText } from './segments';
import styles from './DigitalReadout.module.css';

/**
 * Shows a number in a bordered box, with digits made of seven glowing segments like an old digital
 * clock. Screen readers don't announce it when it changes. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number | string} [props.value] The number to show. Use text to control how it's written, such as '3.50' or '12:45'. It can have digits, spaces and `-`, `.`, `,` or `:`. Anything else is left blank
 * @param {number} [props.digits] The fewest digits to have room for, so the box stays the same size as the number changes. A minus sign takes up one. Grows to fit a longer number
 * @param {boolean} [props.leadingZeros] Fills empty digits with zeros, such as 0042
 * @param {string} [props.title] Shown above the box
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {'small' | 'medium' | 'large'} [props.size] How big the box and its digits are
 * @param {boolean} [props.blur] Adds a soft glow to the digits
 * @param {string} [props.id] Id of the readout, for targeting it in tests, styles or scripts
 */
const DigitalReadout = ({
  value,
  digits = 1,
  leadingZeros = false,
  title,
  accessibleLabel,
  size = 'medium',
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const text = getText(value, digits, leadingZeros);
  const { lit, unlit, width } = drawText(text);

  useNameWarning('DigitalReadout', { title, accessibleLabel }, rest);

  const classes = [
    styles.DigitalReadout,
    styles[`DigitalReadout--${size}`],
    blur && styles['DigitalReadout--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      role="group"
      aria-label={accessibleLabel}
      aria-labelledby={title && !accessibleLabel ? titleId : undefined}
      {...rest}
      ref={ref}
      className={classes}
    >
      {title && <span id={titleId} className={styles.DigitalReadout__title}>{title}</span>}
      <div
        role="img"
        aria-label={String(value ?? '').trim() || 'Blank'}
        className={styles.DigitalReadout__box}
      >
        <svg className={styles.DigitalReadout__digits} viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden="true">
          <path className={styles.DigitalReadout__unlit} d={unlit} />
          <path className={styles.DigitalReadout__lit} d={lit} />
        </svg>
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(DigitalReadout);
