import { forwardRef, useCallback, useId } from 'react';
import { useAnimatedCanvas } from '../../helpers/useAnimatedCanvas';
import Crosshair from '../Crosshair/Crosshair';
import Flicker from '../Flicker/Flicker';
import { drawTerrain } from './drawTerrain';
import styles from './Terrain.module.css';

/* Grid squares flown over each second, when `speed` is 1 */
const SQUARES_PER_SECOND = 3;

const limit = (value) => Math.max(0, Math.min(1, value || 0));

/**
 * A bordered box with an endless flight over wireframe hills. Fills the width it's given, and is 200
 * pixels tall unless `style` or `className` sets a height. Holds still for people who prefer reduced
 * motion. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Heading shown in the upper-left corner. Also names the terrain for screen readers, if there's no `accessibleLabel`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {number} [props.speed] How fast it flies. 2 is twice as fast, and 0 holds still. Eases to a new speed when it changes
 * @param {number} [props.hills] Height of the hills, from 0 (flat) to 1
 * @param {boolean} [props.stars] Adds stars to the sky, behind the hills
 * @param {boolean} [props.crosshair] Adds a targeting mark in the center
 * @param {boolean} [props.rangeFinder] Adds a scale of short lines down the right side, like a cockpit display
 * @param {number | { value: number, label?: string }} [props.reading] Points to a value on the range finder, from 0 (bottom) to 1 (top), and shows the range finder too. `label` is shown beside it, but not read by screen readers
 * @param {boolean} [props.grayscale] Shows everything inside the box in grayscale. The border keeps the theme color
 * @param {boolean} [props.flicker] Adds a brightness flicker, like an old monitor
 * @param {string} [props.accessibleLabel] Describes the terrain to screen readers, which otherwise skip it. Isn't shown on screen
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
  accessibleLabel,
  border = true,
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;
  const shownHills = limit(hills);

  const draw = useCallback(
    (canvas, motion) => drawTerrain(canvas, { ...motion, hills: shownHills, stars }),
    [shownHills, stars],
  );
  const canvasRef = useAnimatedCanvas(draw, speed * SQUARES_PER_SECOND);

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
  const isNamed = Boolean(accessibleLabel || title);

  return (
    <div {...rest} ref={ref} className={classes}>
      <canvas
        ref={canvasRef}
        className={styles.Terrain__canvas}
        role={isNamed ? 'img' : undefined}
        aria-label={accessibleLabel}
        aria-labelledby={title && !accessibleLabel ? titleId : undefined}
        aria-hidden={isNamed ? undefined : true}
      />
      {crosshair && <Crosshair />}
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
      {flicker && <Flicker />}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Terrain);
