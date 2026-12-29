import { forwardRef, useEffect, useId, useRef } from 'react';
import { useReducedMotion } from '../../helpers/useReducedMotion';
import {
  FLAT_PATH,
  GRID_PATH,
  WAVE_RANGE,
  getRange,
  getSoundPath,
  getSpeechLevel,
  getThresholdY,
  getValuesPath,
  getVoicePath,
} from './scopePaths';
import styles from './Scope.module.css';

/* The moment shown when the made-up voice holds still */
const STILL_SECONDS = 1.3;

/* Lines closer to the top than this, as a percentage, have their label underneath instead of above */
const LABEL_SPACE = 20;

/* Runs a function on every frame while an element is on screen, until it returns false */
const animateOnScreen = (element, draw) => {
  let frame = 0;
  const tick = (now) => {
    frame = draw(now) === false ? 0 : requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    cancelAnimationFrame(frame);
    if (entries.at(-1).isIntersecting) frame = requestAnimationFrame(tick);
  });
  observer.observe(element);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
};

/* Whether the latest reading is past a threshold, on the side it warns about */
const isPast = (readings, { value, warn }) => {
  const latest = readings.findLast(Number.isFinite);
  if (warn === 'above') return latest > value;
  if (warn === 'below') return latest < value;
  return false;
};

/**
 * A glowing trace, like an oscilloscope. It draws live sound from `analyser`, your own numbers from
 * `values`, or a made-up voice, whose height `level` can set. If you pass more than one, it uses
 * the first of those. Fills the width it's given, and the trace is 120 pixels tall unless `style` or
 * `className` sets a height. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Heading shown above the trace. Also names the trace for screen readers, if there's no `label`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {number} [props.level] Height of the made-up voice, from 0 (flat) to 1. Without it, the voice rises and falls like speech
 * @param {(number | null)[]} [props.values] Numbers to draw as a line, oldest first. `null` leaves a gap
 * @param {number} [props.min] Value at the bottom, for `values`. The lowest value or threshold by default
 * @param {number} [props.max] Value at the top, for `values`. The highest value or threshold by default
 * @param {(number | { value: number, label?: string, warn?: 'above' | 'below' })[]} [props.thresholds] Dashed lines at these values. Without `values`, the scale is from -1 (bottom) to 1 (top). `label` is shown beside the line, but not read by screen readers. With `warn`, the line and trace brighten while the latest value, or the `level`, is on that side
 * @param {AnalyserNode} [props.analyser] Web Audio node to draw live sound from
 * @param {boolean} [props.grid] Adds faint measuring lines, which split the scale into quarters
 * @param {string} [props.label] Describes the trace to screen readers, which otherwise skip it
 * @param {boolean} [props.blur] Adds a soft glow to the trace
 * @param {string} [props.id] Id of the scope, for targeting it in tests, styles or scripts
 */
const Scope = ({
  title,
  headingLevel = 3,
  level,
  values,
  min,
  max,
  thresholds = [],
  analyser,
  grid = false,
  label,
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;
  const svgRef = useRef(null);
  const traceRef = useRef(null);
  const shownLevelRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const targetLevel = level === undefined ? undefined : Math.max(0, Math.min(1, level || 0));

  let mode = reducedMotion ? 'still' : 'voice';
  if (values) mode = 'values';
  if (analyser) mode = 'sound';

  useEffect(() => {
    if (mode !== 'sound') return undefined;
    const samples = new Float32Array(analyser.fftSize);

    return animateOnScreen(svgRef.current, () => {
      analyser.getFloatTimeDomainData(samples);
      traceRef.current.setAttribute('d', getSoundPath(samples));
    });
  }, [mode, analyser]);

  useEffect(() => {
    if (mode !== 'voice') return undefined;
    let previous;

    return animateOnScreen(svgRef.current, (now) => {
      const seconds = now / 1000;
      const target = targetLevel ?? getSpeechLevel(seconds);
      const shown = shownLevelRef.current ?? target;

      // Eases to a new level over about a third of a second, rather than jumping
      const elapsed = previous === undefined ? 1 / 60 : seconds - previous;
      const eased = shown + (target - shown) * Math.min(1, elapsed * 10);
      previous = seconds;
      shownLevelRef.current = Math.abs(target - eased) < 0.002 ? target : eased;
      traceRef.current.setAttribute('d', getVoicePath(seconds, shownLevelRef.current));

      // Once it's flat, there's nothing to draw until the level changes
      return !(targetLevel === 0 && shownLevelRef.current === 0);
    });
  }, [mode, targetLevel]);

  // The animated modes replace this on every frame
  let path = FLAT_PATH;
  let range = WAVE_RANGE;
  let readings = [];
  const limits = thresholds.map((item) => (typeof item === 'number' ? { value: item } : item));
  if (mode === 'values') {
    readings = values;
    range = getRange(values, limits.map(({ value }) => value), min, max);
    path = getValuesPath(values, range);
  } else if (mode !== 'sound' && targetLevel !== undefined) {
    readings = [targetLevel];
  }
  const lines = limits.map((limit) => ({
    y: getThresholdY(limit.value, range),
    label: limit.label,
    isWarning: isPast(readings, limit),
  }));
  if (mode === 'still') path = getVoicePath(STILL_SECONDS, targetLevel ?? getSpeechLevel(STILL_SECONDS));

  const classes = [
    styles.Scope,
    lines.some(({ isWarning }) => isWarning) && styles['Scope--warning'],
    blur && styles['Scope--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isNamed = Boolean(label || title);

  return (
    <div {...rest} ref={ref} className={classes}>
      {title && <Heading id={titleId} className={styles.Scope__title}>{title}</Heading>}
      <div className={styles.Scope__screen}>
        {/* Separate from the trace, so it doesn't glow */}
        {grid && (
          <svg className={styles.Scope__layer} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.Scope__grid} d={GRID_PATH} vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        <svg
          ref={svgRef}
          className={`${styles.Scope__layer} ${styles['Scope__layer--trace']}`}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          role={isNamed ? 'img' : undefined}
          aria-label={label}
          aria-labelledby={title && !label ? titleId : undefined}
          aria-hidden={isNamed ? undefined : true}
        >
          {mode !== 'values' && (
            <path className={styles.Scope__center} d={FLAT_PATH} vectorEffect="non-scaling-stroke" />
          )}
          {lines.map(({ y, isWarning }, index) => y !== undefined && (
            <path
              key={index}
              className={`${styles.Scope__threshold} ${isWarning ? styles['Scope__threshold--warning'] : ''}`.trim()}
              d={`M0 ${y.toFixed(2)}H100`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {/* The key makes a new path for each mode, so nothing is left over from the last one */}
          <path
            key={mode}
            ref={traceRef}
            className={styles.Scope__trace}
            d={path}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {/* Text can't go in the drawing, which would stretch it */}
        {lines.map(({ y, label: text, isWarning }, index) => y !== undefined && text && (
          <span
            key={index}
            className={[
              styles.Scope__thresholdLabel,
              y < LABEL_SPACE && styles['Scope__thresholdLabel--under'],
              isWarning && styles['Scope__thresholdLabel--warning'],
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ top: `${y}%` }}
            aria-hidden="true"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Scope);
