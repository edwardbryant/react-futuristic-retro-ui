import { forwardRef, useEffect, useRef } from 'react';
import { animateOnScreen } from '../../helpers/animateOnScreen';
import { useReducedMotion } from '../../helpers/useReducedMotion';
import { drawTerrain } from './drawTerrain';
import styles from './Terrain.module.css';

/* Grid squares flown over each second, when `speed` is 1 */
const SQUARES_PER_SECOND = 3;

/**
 * A bordered box with an endless flight over wireframe hills. Fills the width it's given, and is 200
 * pixels tall unless `style` or `className` sets a height. Holds still for people who prefer reduced
 * motion. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.speed] How fast it flies. 2 is twice as fast, and 0 holds still
 * @param {number} [props.hills] Height of the hills, from 0 (flat) to 1
 * @param {string} [props.label] Describes the terrain to screen readers, which otherwise skip it
 * @param {boolean} [props.blur] Adds a soft glow to the lines and border
 * @param {string} [props.id] Id of the box, for targeting it in tests, styles or scripts
 */
const Terrain = ({
  speed = 1,
  hills = 0.5,
  label,
  blur = true,
  className,
  ...rest
}, ref) => {
  const canvasRef = useRef(null);
  const distanceRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const shownSpeed = reducedMotion ? 0 : speed;
  const shownHills = Math.max(0, Math.min(1, hills || 0));

  useEffect(() => {
    const canvas = canvasRef.current;
    const draw = () => drawTerrain(canvas, {
      distance: distanceRef.current,
      hills: shownHills,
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
    const stop = shownSpeed
      ? animateOnScreen(canvas, (now) => {
        // Carries on from the same place after a pause, such as being off screen
        const elapsed = previous === undefined ? 0 : Math.min(0.1, (now - previous) / 1000);
        previous = now;
        distanceRef.current += elapsed * shownSpeed * SQUARES_PER_SECOND;
        draw();
      })
      : undefined;

    return () => {
      stop?.();
      observer.disconnect();
      canvas.removeEventListener('transitionend', draw);
    };
  }, [shownSpeed, shownHills]);

  const classes = [styles.Terrain, blur && styles['Terrain--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} ref={ref} className={classes}>
      <canvas
        ref={canvasRef}
        className={styles.Terrain__canvas}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Terrain);
