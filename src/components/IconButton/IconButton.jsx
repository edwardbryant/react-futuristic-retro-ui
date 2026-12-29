import { forwardRef } from 'react';
import { useSound } from '../../sounds/useSound';
import styles from './IconButton.module.css';

/**
 * A compact button that shows only an icon, for actions such as closing a panel.
 * Also accepts all native `<button>` attributes.
 *
 * @param {object} props
 * @param {string} props.label Describes the button to screen readers, such as 'Close'. Not shown on screen
 * @param {'square' | 'round' | 'bracket'} [props.variant] Visual style of the button
 * @param {'normal' | 'inline'} [props.size] 'inline' scales with the text around it, to sit within a line of text
 * @param {boolean} [props.blur] Adds a soft glow to the icon and border
 * @param {boolean} [props.flicker] Adds a brightness flicker to the component
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the button, for targeting it in tests, styles or scripts
 */
const IconButton = ({
  label,
  variant = 'square',
  size = 'normal',
  blur = true,
  flicker = false,
  sound = true,
  className,
  type = 'button',
  onClick,
  onPointerEnter,
  ...rest
}, ref) => {
  const playSound = useSound(sound);

  const classes = [
    styles.IconButton,
    styles[`IconButton--${variant}`],
    styles[`IconButton--${size}`],
    blur && styles['IconButton--blur'],
    flicker && styles['IconButton--flicker'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    playSound('click');
    onClick?.(event);
  };

  const handlePointerEnter = (event) => {
    // Touch screens report a tap as a hover, so only a mouse makes the hover sound
    if (event.pointerType === 'mouse' && !event.currentTarget.disabled) {
      playSound('hover');
    }
    onPointerEnter?.(event);
  };

  return (
    <button
      type={type}
      className={classes}
      aria-label={label}
      {...rest}
      ref={ref}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
    />
  );
};

export default /* @__PURE__ */ forwardRef(IconButton);
