import { forwardRef } from 'react';
import { useSound } from '../../sounds/useSound';
import { toKeyShortcuts } from '../../hotkeys/keyShortcuts';
import styles from './Button.module.css';

/**
 * A text button for actions, with an optional icon, hotkey label and loading state.
 * Also accepts all native `<button>` attributes.
 *
 * @param {object} props
 * @param {'default' | 'accent' | 'ghost' | 'bracket'} [props.variant] Visual style of the button
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the button
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 * @param {boolean} [props.flicker] Adds a brightness flicker to the component
 * @param {string} [props.hotkey] Key shown before the label, such as 'F2' or 'CTRL+S'. Label only: it doesn't listen for the key
 * @param {import('react').ReactNode} [props.icon] Icon shown before the text, such as `<AddIcon />`. For a button with only an icon, use IconButton
 * @param {boolean} [props.loading] Shows a loader and ignores clicks, without changing size
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the button, for targeting it in tests, styles or scripts
 */
const Button = ({
  variant = 'default',
  size = 'medium',
  blur = true,
  flicker = false,
  sound = true,
  loading = false,
  hotkey,
  icon,
  className,
  type = 'button',
  children,
  onClick,
  onPointerEnter,
  ...rest
}, ref) => {
  const playSound = useSound(sound);

  const classes = [
    styles.Button,
    styles[`Button--${variant}`],
    styles[`Button--${size}`],
    blur && styles['Button--blur'],
    flicker && styles['Button--flicker'],
    loading && styles['Button--loading'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    if (loading) {
      // Also stops submit buttons from sending their form again
      event.preventDefault();
      return;
    }
    playSound('click');
    onClick?.(event);
  };

  const handlePointerEnter = (event) => {
    // Touch screens report a tap as a hover, so only a mouse makes the hover sound
    if (event.pointerType === 'mouse' && !loading && !event.currentTarget.disabled) {
      playSound('hover');
    }
    onPointerEnter?.(event);
  };

  // aria-disabled rather than disabled, so keyboard focus isn't lost
  const loadingProps = loading ? { 'aria-busy': true, 'aria-disabled': true } : {};

  return (
    <button
      type={type}
      className={classes}
      aria-keyshortcuts={hotkey ? toKeyShortcuts(hotkey) : undefined}
      {...rest}
      ref={ref}
      {...loadingProps}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
    >
      {hotkey && <kbd className={styles.Button__hotkey} aria-hidden="true">{hotkey}</kbd>}
      <span>
        {icon && <span className={styles.Button__icon}>{icon}</span>}
        {children}
      </span>
    </button>
  );
};

export default /* @__PURE__ */ forwardRef(Button);
