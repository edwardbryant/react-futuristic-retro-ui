import { forwardRef, useEffect, useId, useRef } from 'react';
import { animateOnScreen } from '../../helpers/animateOnScreen';
import { useReducedMotion } from '../../helpers/useReducedMotion';
import { drawTerrain } from './drawTerrain';
import styles from './Terrain.module.css';

/* Grid squares flown over each second, when `speed` is 1 */
const SQUARES_PER_SECOND = 3;

/* How quickly it eases to a new speed. At 2, it's nearly there after 2 seconds. */
const EASING = 2;

/* Four corners, and a line from the middle of each side toward the center */
const CROSSHAIR_PATH = 'M10 20V10H20M40 10H50V20M50 40V50H40M20 50H10V40M30 4V22M30 38V56M4 30H22M38 30H56';

const limit = (value) => Math.max(0, Math.min(1, value || 0));

/**
 * A bordered box with an endless flight over wireframe hills. Fills the width it's given, and is 200
 * pixels tall unless `style` or `className` sets a height. Holds still for people who prefer reduced
 * motion. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Heading shown in the upper-left corner. Also names the terrain for screen readers, if there's no `label`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {number} [props.speed] How fast it flies. 2 is twice as fast, and 0 holds still. Eases to a new speed when it changes
 * @param {number} [props.hills] Height of the hills, from 0 (flat) to 1
 * @param {boolean} [props.stars] Adds stars to the sky, behind the hills
 * @param {boolean} [props.crosshair] Adds a targeting mark in the center
 * @param {boolean} [props.rangeFinder] Adds a scale of short lines down the right side, like a cockpit display
 * @param {number | { value: number, label?: string }} [props.reading] Points to a value on the range finder, from 0 (bottom) to 1 (top), and shows the range finder too. `label` is shown beside it, but not read by screen readers
 * @param {boolean} [props.grayscale] Shows everything inside the box in grayscale. The border keeps the theme color
 * @param {boolean} [props.flicker] Adds a brightness flicker, like an old monitor
 * @param {string} [props.label] Describes the terrain to screen readers, which otherwise skip it. Isn't shown on screen
 * @param {boolean} [props.border] Puts it in a dark box with a border. Set to false to show whatever is behind it
 * @param {boolean} [props.blur] Adds a soft glow to the lines and border
 * @param {string} [props.id] Id of the box, for targeting it in tests, styles or scripts
 */
const Terrain = ({
  title,
  headingLevel = 3,
  speed = 1,
  hills = 0.5,
  stars = false,
  crosshair = false,
  rangeFinder = false,
  reading,
  grayscale = false,
  flicker = false,
  label,
  border = true,
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;
  const canvasRef = useRef(null);
  const distanceRef = useRef(0);
  const shownSpeedRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const targetSpeed = speed || 0;
  const shownHills = limit(hills);

  useEffect(() => {
    const canvas = canvasRef.current;
    const draw = () => drawTerrain(canvas, {
      distance: distanceRef.current,
      hills: shownHills,
      stars,
      color: getComputedStyle(canvas).color,
    });

    // Matches the drawing to the size of the box, so the lines stay sharp
    const observer = new ResizeObserver(() => {
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      draw();
    });
    observer.observe(canvas);

    // The CSS gives the color a tiny transition, so this runs when the theme changes
    canvas.addEventListener('transitionend', draw);

    let previous;
    const stop = reducedMotion
      ? undefined
      : animateOnScreen(canvas, (now) => {
        // Carries on from the same place after a pause, such as being off screen
        const elapsed = previous === undefined ? 0 : Math.min(0.1, (now - previous) / 1000);
        previous = now;

        // Starts at full speed, then eases to any new one
        const shown = shownSpeedRef.current ?? targetSpeed;
        const eased = shown + (targetSpeed - shown) * Math.min(1, elapsed * EASING);
        shownSpeedRef.current = Math.abs(targetSpeed - eased) < 0.01 ? targetSpeed : eased;
        distanceRef.current += elapsed * shownSpeedRef.current * SQUARES_PER_SECOND;
        draw();

        // Once it's stopped, there's nothing to draw until something changes
        return targetSpeed !== 0 || shownSpeedRef.current !== 0;
      });

    return () => {
      stop?.();
      observer.disconnect();
      canvas.removeEventListener('transitionend', draw);
    };
  }, [reducedMotion, targetSpeed, shownHills, stars]);

  const classes = [
    styles.Terrain,
    border && styles['Terrain--bordered'],
    grayscale && styles['Terrain--grayscale'],
    blur && styles['Terrain--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasReading = reading !== undefined && reading !== null;
  const { value, label: readingLabel } = typeof reading === 'object' && hasReading ? reading : { value: reading };
  const isNamed = Boolean(label || title);

  return (
    <div {...rest} ref={ref} className={classes}>
      <canvas
        ref={canvasRef}
        className={styles.Terrain__canvas}
        role={isNamed ? 'img' : undefined}
        aria-label={label}
        aria-labelledby={title && !label ? titleId : undefined}
        aria-hidden={isNamed ? undefined : true}
      />
      {crosshair && (
        <svg className={styles.Terrain__crosshair} viewBox="0 0 60 60" aria-hidden="true">
          {/* The first is a dark outline, so the mark stands out from the terrain */}
          <path className={styles.Terrain__crosshairOutline} d={CROSSHAIR_PATH} />
          <path d={CROSSHAIR_PATH} />
        </svg>
      )}
      {(rangeFinder || hasReading) && (
        <div className={styles.Terrain__rangeFinder} aria-hidden="true">
          {hasReading && (
            <div className={styles.Terrain__reading} style={{ bottom: `${limit(value) * 100}%` }}>
              {readingLabel}
            </div>
          )}
        </div>
      )}
      {title && <Heading id={titleId} className={styles.Terrain__title}>{title}</Heading>}
      {flicker && <div className={styles.Terrain__flicker} />}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Terrain);
