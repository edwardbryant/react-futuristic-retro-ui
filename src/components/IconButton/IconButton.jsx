import { forwardRef } from 'react';
import { getLinkProps } from '../../helpers/linkProps';
import { useNameWarning } from '../../helpers/useNameWarning';
import { useSound } from '../../sounds/useSound';
import styles from './IconButton.module.css';

/**
 * A compact button that shows only an icon, for actions such as closing a panel.
 * With an `href`, it's a link that looks the same.
 * Also accepts all native `<button>` attributes.
 *
 * @param {object} props
 * @param {string} props.accessibleLabel Describes the button to screen readers, such as 'Close'. Not shown on screen
 * @param {'square' | 'round' | 'bracket'} [props.variant] Visual style of the button
 * @param {'normal' | 'inline'} [props.size] 'inline' scales with the text around it, to sit within a line of text
 * @param {string} [props.href] Address to go to. Makes it a link, which also accepts native `<a>` attributes such as `target`. For actions on the page, leave it out and use `onClick`
 * @param {boolean} [props.disabled] Dims the button and stops it being used. Works on links too
 * @param {boolean} [props.blur] Adds a soft glow to the icon and border
 * @param {boolean} [props.flicker] Adds a brightness flicker to the component
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the button, for targeting it in tests, styles or scripts
 */
const IconButton = ({
  accessibleLabel,
  variant = 'square',
  size = 'normal',
  blur = true,
  flicker = false,
  sound = true,
  disabled = false,
  href,
  className,
  type = 'button',
  onClick,
  onPointerEnter,
  ...rest
}, ref) => {
  const playSound = useSound(sound);
  const isLink = href !== undefined && href !== null;
  const Element = isLink ? 'a' : 'button';

  useNameWarning('IconButton', { accessibleLabel }, rest);

  const classes = [
    styles.IconButton,
    styles[`IconButton--${variant}`],
    styles[`IconButton--${size}`],
    blur && styles['IconButton--blur'],
    flicker && styles['IconButton--flicker'],
    disabled && styles['IconButton--disabled'],
    isLink && styles['IconButton--link'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    // Browsers do this for buttons, but not links
    if (disabled) return;
    playSound('click');
    onClick?.(event);
  };

  const handlePointerEnter = (event) => {
    // Touch screens report a tap as a hover, so only a mouse makes the hover sound
    if (event.pointerType === 'mouse' && !event.currentTarget.disabled && !disabled) {
      playSound('hover');
    }
    onPointerEnter?.(event);
  };

  return (
    <Element
      {...(isLink ? getLinkProps({ href, disabled }) : { type, disabled })}
      className={classes}
      aria-label={accessibleLabel}
      {...rest}
      ref={ref}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
    />
  );
};

export default /* @__PURE__ */ forwardRef(IconButton);
