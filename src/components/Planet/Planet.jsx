import { forwardRef, useCallback, useId } from 'react';
import { useAnimatedCanvas } from '../../helpers/useAnimatedCanvas';
import Crosshair from '../Crosshair/Crosshair';
import Flicker from '../Flicker/Flicker';
import { drawPlanet } from './drawPlanet';
import styles from './Planet.module.css';

/* How long a full turn takes, in seconds, when `speed` is 1 */
const SECONDS_PER_TURN = 16;

/**
 * A bordered box with a spinning wireframe planet. Fills the width it's given, and is 200 pixels tall
 * unless `style` or `className` sets a height. Holds still for people who prefer reduced motion. Also
 * accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Heading shown in the upper-left corner. Also names the planet for screen readers, if there's no `accessibleLabel`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {number} [props.speed] How fast it spins. 2 is twice as fast, 0 holds still, and less than 0 spins the other way. Eases to a new speed when it changes
 * @param {number} [props.scale] Size of the planet compared to the box. 1 reaches the edges, and more goes past them
 * @param {boolean} [props.stars] Adds stars behind the planet
 * @param {boolean} [props.crosshair] Adds a targeting mark in the center
 * @param {boolean} [props.grayscale] Shows everything inside the box in grayscale. The border keeps the theme color
 * @param {boolean} [props.flicker] Adds a brightness flicker, like an old monitor
 * @param {string} [props.accessibleLabel] Describes the planet to screen readers, which otherwise skip it. Isn't shown on screen
 * @param {boolean} [props.border] Puts it in a dark box with a border. Set to false to show whatever is behind it
 * @param {boolean} [props.blur] Adds a soft glow to the lines and border
 * @param {string} [props.id] Id of the box, for targeting it in tests, styles or scripts
 */
const Planet = ({
  title,
  headingLevel = 3,
  speed = 1,
  scale = 0.75,
  stars = false,
  crosshair = false,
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

  const draw = useCallback(
    (canvas, motion) => drawPlanet(canvas, { ...motion, scale, stars }),
    [scale, stars],
  );
  const canvasRef = useAnimatedCanvas(draw, speed / SECONDS_PER_TURN);

  const classes = [
    styles.Planet,
    border && styles['Planet--bordered'],
    grayscale && styles['Planet--grayscale'],
    blur && styles['Planet--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isNamed = Boolean(accessibleLabel || title);

  return (
    <div {...rest} ref={ref} className={classes}>
      <canvas
        ref={canvasRef}
        className={styles.Planet__canvas}
        role={isNamed ? 'img' : undefined}
        aria-label={accessibleLabel}
        aria-labelledby={title && !accessibleLabel ? titleId : undefined}
        aria-hidden={isNamed ? undefined : true}
      />
      {crosshair && <Crosshair />}
      {title && <Heading id={titleId} className={styles.Planet__title}>{title}</Heading>}
      {flicker && <Flicker />}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Planet);
