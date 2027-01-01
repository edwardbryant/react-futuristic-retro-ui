import { forwardRef, Fragment, useImperativeHandle, useRef } from 'react';
import { getFraction, getWholePart } from '../../helpers/progress';
import { useProgressSound } from '../../sounds/useProgressSound';
import Stars from './Stars';
import { useCrowdedLabels } from './useCrowdedLabels';
import styles from './ProgressTravel.module.css';

/**
 * Shows progress as a ship travelling between two planets, along a row of dots that light up
 * behind it. The destination lights up when it arrives.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] Progress so far, from 0 to `max`
 * @param {number} [props.max] The value that counts as complete, when the ship arrives
 * @param {string} [props.name] The ship's name, shown above it
 * @param {string} [props.origin] Where the ship set out from, shown on the left
 * @param {string} [props.destination] Where the ship is going, shown on the right
 * @param {number} [props.steps] Number of dots between the planets, at least 2
 * @param {{ name: string, after: number }[]} [props.waypoints] Places along the way, each marked by a line. `after` is the dot it comes after, counting from 1. Names that don't fit are hidden, leaving the line
 * @param {boolean} [props.stars] Shows dim stars drifting past behind the ship
 * @param {boolean} [props.blur] Adds a soft glow to the ship, planets and dots
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the progress bar, for targeting it in tests, styles or scripts
 */
const ProgressTravel = ({
  value = 0,
  max = 100,
  name = 'Ship',
  origin = 'Origin',
  destination = 'Destination',
  steps = 40,
  waypoints = [],
  stars = true,
  blur = true,
  sound = true,
  className,
  ...rest
}, ref) => {
  const rootRef = useRef(null);
  const crowdedLabels = useCrowdedLabels(rootRef, waypoints, steps);
  const lastDot = Math.max(steps - 1, 1);
  const fraction = getFraction(value, max);
  const shipDot = getWholePart(fraction, lastDot);
  const hasArrived = shipDot === lastDot;

  useProgressSound(shipDot, lastDot, { enabled: sound, progress: 'tick', complete: 'spinDown' });

  // Gives the app the same element that's used here
  useImperativeHandle(ref, () => rootRef.current, []);

  const classes = [
    styles.ProgressTravel,
    hasArrived && styles['ProgressTravel--arrived'],
    blur && styles['ProgressTravel--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      role="progressbar"
      aria-label={`${name}, ${origin} to ${destination}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={getWholePart(fraction, 100)}
      {...rest}
      ref={rootRef}
      className={classes}
    >
      {stars && <Stars />}
      <div className={`${styles.ProgressTravel__planet} ${styles['ProgressTravel__planet--origin']}`}>
        <span className={styles.ProgressTravel__planetDot} />
        <span>{origin}</span>
      </div>
      <div className={styles.ProgressTravel__track}>
        {Array.from({ length: lastDot + 1 }, (_, index) => (
          <Fragment key={index}>
            {index === shipDot ? (
              <span className={styles.ProgressTravel__ship}>
                <span className={styles.ProgressTravel__shipLabel}>{name}</span>
              </span>
            ) : (
              <span className={index < shipDot ? `${styles.ProgressTravel__dot} ${styles['ProgressTravel__dot--passed']}` : styles.ProgressTravel__dot} />
            )}
            {waypoints
              .filter(({ after }) => after === index + 1)
              .map((waypoint) => (
                <span key={waypoint.name} className={styles.ProgressTravel__waypoint}>
                  <span
                    className={`${styles.ProgressTravel__waypointLabel} ${crowdedLabels.includes(waypoint.name) ? styles['ProgressTravel__waypointLabel--crowded'] : ''}`.trim()}
                  >
                    {waypoint.name}
                  </span>
                </span>
              ))}
          </Fragment>
        ))}
      </div>
      <div className={`${styles.ProgressTravel__planet} ${styles['ProgressTravel__planet--destination']}`}>
        <span className={styles.ProgressTravel__planetDot} />
        <span>{destination}</span>
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(ProgressTravel);
