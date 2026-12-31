import { forwardRef, useId } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { useSound } from '../../sounds/useSound';
import styles from './SlideSwitch.module.css';

/**
 * An on/off switch with a tab that slides along a short track, and a light in the tab that shows when
 * it's on. Matches FaderHorizontal. The `title` is to the left of it. Give it a `title`, or an
 * `accessibleLabel` if there's no visible text. Also accepts all native `<input>` attributes, such
 * as `disabled` and `name`. `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Says what the switch is for, shown to the left of it. Clicking it flips the switch
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {boolean} [props.checked] Whether it's on, if your app keeps track of it. Update it in `onChange`
 * @param {boolean} [props.defaultChecked] Whether it starts on, if the switch keeps track of it. Off by default
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs when it's flipped. Whether it's now on is `event.target.checked`
 * @param {'default' | 'accent'} [props.variant] Background of the tab: 'default' is one solid color, and 'accent' has diagonal stripes
 * @param {'small' | 'medium' | 'large'} [props.size] 'small' is as tall as a fader's handle, and lines up with ProgressBasic too. 'medium' and 'large' are the same height as a Button of that size
 * @param {boolean} [props.blur] Adds a soft glow to the track and tab
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the `<input>` itself, for tests, styles or scripts. Made for you if you don't set one
 */
const SlideSwitch = ({
  title,
  accessibleLabel,
  variant = 'default',
  size = 'small',
  blur = true,
  sound = true,
  id,
  className,
  style,
  onChange,
  onPointerEnter,
  ...rest
}, ref) => {
  const playSound = useSound(sound);
  const ownId = useId();
  const inputId = id ?? ownId;

  useNameWarning('SlideSwitch', { title, accessibleLabel }, rest, inputId);

  const classes = [
    styles.SlideSwitch,
    styles[`SlideSwitch--${variant}`],
    styles[`SlideSwitch--${size}`],
    blur && styles['SlideSwitch--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleChange = (event) => {
    playSound('click');
    onChange?.(event);
  };

  const handlePointerEnter = (event) => {
    // Touch screens report a tap as a hover, so only a mouse makes the hover sound
    if (event.pointerType === 'mouse' && !event.currentTarget.disabled) playSound('hover');
    onPointerEnter?.(event);
  };

  return (
    <span className={classes} style={style}>
      {title && <label htmlFor={inputId} className={styles.SlideSwitch__title}>{title}</label>}
      <input
        aria-label={accessibleLabel}
        {...rest}
        ref={ref}
        type="checkbox"
        role="switch"
        id={inputId}
        onChange={handleChange}
        onPointerEnter={handlePointerEnter}
        className={styles.SlideSwitch__input}
      />
    </span>
  );
};

export default /* @__PURE__ */ forwardRef(SlideSwitch);
