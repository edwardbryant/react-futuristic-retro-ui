import { forwardRef, useId } from 'react';
import { getFraction, getWholePart } from '../../helpers/progress';
import { useNameWarning } from '../../helpers/useNameWarning';
import { ChevronRightIcon } from '../../icons';
import { useProgressSound } from '../../sounds/useProgressSound';
import CharacterRow from './CharacterRow';
import styles from './ProgressBasic.module.css';

const DEFAULT_CHARACTER = '|';

/**
 * Shows progress in a single row: a title, a bar that fills from left to right, and a percentage.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {number} [props.value] Progress so far, from 0 to `max`
 * @param {number} [props.max] The value that counts as complete
 * @param {string} [props.title] Shown before the bar
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {number | string} [props.titleWidth] Width of the title including its icon, in pixels or as a CSS length. Set the same width on each one in a stack to line up their bars. Grows to fit a longer title. The title's own width by default
 * @param {'solid' | 'accent' | 'squares' | 'characters'} [props.variant] Visual style of the bar
 * @param {string} [props.character] The single character that fills the bar, such as '*'. Only for the `characters` variant
 * @param {boolean} [props.blur] Adds a soft glow to the bar
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the progress bar, for targeting it in tests, styles or scripts
 */
const ProgressBasic = ({
  value = 0,
  max = 100,
  title,
  accessibleLabel,
  titleWidth,
  variant = 'solid',
  character = DEFAULT_CHARACTER,
  blur = true,
  sound = true,
  className,
  style,
  ...rest
}, ref) => {
  const titleId = useId();
  const fraction = getFraction(value, max);
  const percent = getWholePart(fraction, 100);

  useProgressSound(percent, 100, { enabled: sound, progress: 'tick', complete: 'relay' });

  useNameWarning('ProgressBasic', { title, accessibleLabel }, rest);

  const classes = [styles.ProgressBasic, styles[`ProgressBasic--${variant}`], blur && styles['ProgressBasic--blur'], className]
    .filter(Boolean)
    .join(' ');

  // Array.from keeps characters such as emoji whole
  const characterRow = variant === 'characters' && (
    <CharacterRow character={Array.from(character)[0] ?? DEFAULT_CHARACTER} />
  );

  return (
    <div
      role="progressbar"
      aria-label={accessibleLabel}
      aria-labelledby={title && !accessibleLabel ? titleId : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      {...rest}
      ref={ref}
      className={classes}
      style={{ ...style, '--progress': `${fraction * 100}%` }}
    >
      <span className={styles.ProgressBasic__label} style={{ flexBasis: titleWidth }}>
        <ChevronRightIcon className={styles.ProgressBasic__icon} width={16} height={16} />
        {title && <span id={titleId}>{title}</span>}
      </span>
      <div className={styles.ProgressBasic__bar} aria-hidden="true">
        <div className={styles.ProgressBasic__track}>
          {characterRow}
          <div className={styles.ProgressBasic__fill}>{characterRow}</div>
        </div>
      </div>
      <span className={styles.ProgressBasic__percent}>
        <span className={styles.ProgressBasic__percentText}>{percent}%</span>
      </span>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(ProgressBasic);
