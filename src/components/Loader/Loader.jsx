import { forwardRef } from 'react';
import { createRandom } from '../../helpers/createRandom';
import styles from './Loader.module.css';

/* Each light in the memory variant blinks at its own speed. Looks random, but is always the same. */
const random = createRandom(7);
const LIGHTS = Array.from({ length: 40 }, () => ({
  // For people who prefer reduced motion, as the blinking hides it
  opacity: [0.15, 0.5, 1][Math.floor(random() * 3)],
  animationDuration: `${(1.2 + random() * 1.6).toFixed(2)}s`,
  animationDelay: `${(random() * -3).toFixed(2)}s`,
}));

/**
 * Shows that a page or panel is loading, when there's no way to know how long it will take. If there is,
 * use one of the progress components instead. Screen readers announce it as "Loading".
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {'scanner' | 'memory' | 'hazard'} [props.variant] 'scanner' is a row of blocks with a light that goes from side to side, 'memory' is a grid of blinking squares, and 'hazard' is a bar of moving stripes
 * @param {'medium' | 'large'} [props.size] Size of the loader: 'medium' suits a panel, and 'large' suits a whole page
 * @param {import('react').ReactNode} [props.title] Text shown with the loader, such as 'Loading'. It's inside the bar for 'hazard', and below the others. None by default
 * @param {string} [props.accessibleLabel] Read by screen readers instead of the `title`. Isn't shown on screen. 'Loading' by default, if there's no `title`
 * @param {boolean} [props.blur] Adds a soft glow
 * @param {string} [props.id] Id of the loader, for targeting it in tests, styles or scripts
 */
const Loader = ({
  variant = 'scanner',
  size = 'medium',
  title,
  accessibleLabel,
  blur = true,
  className,
  ...rest
}, ref) => {
  const label = accessibleLabel ?? (title ? undefined : 'Loading');

  const classes = [
    styles.Loader,
    styles[`Loader--${variant}`],
    styles[`Loader--${size}`],
    blur && styles['Loader--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const text = title && (
    <span className={styles.Loader__title} aria-hidden={label ? true : undefined}>{title}</span>
  );

  return (
    <div role="status" {...rest} ref={ref} className={classes}>
      {variant === 'scanner' && (
        <div className={styles.Loader__blocks}><span className={styles.Loader__light} /></div>
      )}
      {variant === 'memory' && (
        <div className={styles.Loader__squares}>
          {LIGHTS.map((style, index) => <span key={index} className={styles.Loader__square} style={style} />)}
        </div>
      )}
      {variant === 'hazard' ? <div className={styles.Loader__stripes}>{text}</div> : text}
      {/* Text rather than an aria-label, as screen readers only announce text when a status appears */}
      {label && <span className={styles.Loader__label}>{label}</span>}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Loader);
