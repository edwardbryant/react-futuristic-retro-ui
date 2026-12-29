import { forwardRef } from 'react';
import { useSound } from '../../sounds/useSound';
import { getLinkProps } from '../../helpers/linkProps';
import { toKeyShortcuts } from '../../hotkeys/keyShortcuts';
import styles from './Button.module.css';

/**
 * A text button for actions, with an optional icon, hotkey label and loading state.
 * With an `href`, it's a link that looks the same.
 * Also accepts all native `<button>` attributes.
 *
 * @param {object} props
 * @param {'default' | 'accent' | 'ghost' | 'bracket'} [props.variant] Visual style of the button
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the button
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 * @param {boolean} [props.flicker] Adds a brightness flicker to the component
 * @param {string} [props.hotkey] Key shown before the label, such as 'F2' or 'CTRL+S'. Label only: it doesn't listen for the key
 * @param {import('react').ReactNode} [props.icon] Icon shown before the text, such as `<AddIcon />`. For a button with only an icon, use IconButton
 * @param {string} [props.href] Address to go to. Makes it a link, which also accepts native `<a>` attributes such as `target`. For actions on the page, leave it out and use `onClick`
 * @param {boolean} [props.disabled] Dims the button and stops it being used. Works on links too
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
  disabled = false,
  href,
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
  const isLink = href !== undefined && href !== null;
  const Element = isLink ? 'a' : 'button';

  const classes = [
    styles.Button,
    styles[`Button--${variant}`],
    styles[`Button--${size}`],
    blur && styles['Button--blur'],
    flicker && styles['Button--flicker'],
    loading && styles['Button--loading'],
    disabled && styles['Button--disabled'],
    isLink && styles['Button--link'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    if (loading || disabled) {
      // Also stops submit buttons from sending their form again
      event.preventDefault();
      return;
    }
    playSound('click');
    onClick?.(event);
  };

  const handlePointerEnter = (event) => {
    // Touch screens report a tap as a hover, so only a mouse makes the hover sound
    if (event.pointerType === 'mouse' && !loading && !event.currentTarget.disabled && !disabled) {
      playSound('hover');
    }
    onPointerEnter?.(event);
  };

  // aria-disabled rather than disabled, so keyboard focus isn't lost
  const loadingProps = loading ? { 'aria-busy': true, 'aria-disabled': true } : {};

  return (
    <Element
      {...(isLink ? getLinkProps({ href, disabled, loading }) : { type, disabled })}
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
    </Element>
  );
};

export default /* @__PURE__ */ forwardRef(Button);
