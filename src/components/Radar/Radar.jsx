import { forwardRef, useCallback, useEffect, useId, useRef } from 'react';
import { useAnimatedCanvas } from '../../helpers/useAnimatedCanvas';
import { useReducedMotion } from '../../helpers/useReducedMotion';
import { useSound } from '../../sounds/useSound';
import Flicker from '../Flicker/Flicker';
import { SCREEN, drawBorder, drawRadar, getPosition } from './drawRadar';
import styles from './Radar.module.css';

/* How long a full turn takes, in seconds, when `speed` is 1 */
const SECONDS_PER_TURN = 4;

const NO_BLIPS = [];

/* Places a label beside its blip, on the side nearer the center so it stays on the screen */
const getLabelStyle = (blip) => {
  const { x, y } = getPosition(blip);
  const toLength = (number) => `${(50 + number * SCREEN * 50).toFixed(2)}%`;
  return {
    left: toLength(x),
    top: toLength(y),
    transform: `translate(${x > 0 ? 'calc(-100% - 8px)' : '8px'}, -50%)`,
  };
};

/**
 * A round radar screen in a patterned border, with a line that sweeps around and lights up each blip as
 * it passes. For people who prefer reduced motion, the line holds still and every blip stays lit. Also
 * accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {{ angle: number, distance: number, label?: string }[]} [props.blips] What it has found. `angle` is in degrees clockwise from the top, and `distance` is from 0 (the center) to 1 (the edge). `label` is shown beside the blip, but not read by screen readers
 * @param {import('react').ReactNode} [props.title] Heading shown under the radar. Also names the radar for screen readers, if there's no `accessibleLabel`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {number | string} [props.width] How wide and tall the radar is, in pixels or as a CSS length. 240 pixels by default, and never wider than the space around it
 * @param {number} [props.speed] How fast it sweeps. 2 is twice as fast, 0 holds still, and less than 0 goes the other way. Eases to a new speed when it changes
 * @param {boolean} [props.grayscale] Shows everything inside the border in grayscale. The border and title keep the theme color
 * @param {boolean} [props.flicker] Adds a brightness flicker, like an old monitor
 * @param {string} [props.accessibleLabel] Describes the radar to screen readers, which otherwise skip it. Isn't shown on screen. Say what it has found, such as 'Radar: 3 ships nearby'
 * @param {boolean} [props.blur] Adds a soft glow to the lines
 * @param {boolean} [props.sound] Plays a ping each time the line sweeps around, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the radar, for targeting it in tests, styles or scripts
 */
const Radar = ({
  blips = NO_BLIPS,
  title,
  headingLevel = 3,
  width,
  speed = 1,
  grayscale = false,
  flicker = false,
  accessibleLabel,
  blur = true,
  sound = true,
  className,
  style,
  ...rest
}, ref) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;
  const reducedMotion = useReducedMotion();
  const isStill = reducedMotion || !speed;
  const direction = speed < 0 ? -1 : 1;
  const playSound = useSound(sound);
  const turnsRef = useRef(0);

  // While it's moving, the next frame picks up any new blips, so they don't interrupt the sweep
  const blipsRef = useRef(blips);
  useEffect(() => {
    blipsRef.current = blips;
  }, [blips]);
  // While it's still, a change to this draws it again
  const stillBlips = isStill ? JSON.stringify(blips) : null;

  const draw = useCallback(
    (canvas, motion) => {
      drawRadar(canvas, {
        ...motion,
        blips: stillBlips === null ? blipsRef.current : JSON.parse(stillBlips),
        direction,
        isStill,
      });
      // Each time it gets back to the top
      const turns = Math.trunc(motion.distance);
      if (turns !== turnsRef.current) playSound('ping');
      turnsRef.current = turns;
    },
    [stillBlips, direction, isStill, playSound],
  );
  const canvasRef = useAnimatedCanvas(draw, speed / SECONDS_PER_TURN);
  const borderRef = useAnimatedCanvas(drawBorder, 0);

  const classes = [
    styles.Radar,
    grayscale && styles['Radar--grayscale'],
    blur && styles['Radar--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isNamed = Boolean(accessibleLabel || title);

  return (
    <div {...rest} ref={ref} className={classes} style={{ width, ...style }}>
      <div className={styles.Radar__dial}>
        <canvas
          ref={canvasRef}
          className={styles.Radar__canvas}
          role={isNamed ? 'img' : undefined}
          aria-label={accessibleLabel}
          aria-labelledby={title && !accessibleLabel ? titleId : undefined}
          aria-hidden={isNamed ? undefined : true}
        />
        <canvas ref={borderRef} className={styles.Radar__border} aria-hidden="true" />
        {blips.map((blip, index) => blip.label && (
          <span key={index} className={styles.Radar__label} style={getLabelStyle(blip)} aria-hidden="true">
            {blip.label}
          </span>
        ))}
        {flicker && <span className={styles.Radar__flicker}><Flicker /></span>}
      </div>
      {title && <Heading id={titleId} className={styles.Radar__title}>{title}</Heading>}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Radar);
