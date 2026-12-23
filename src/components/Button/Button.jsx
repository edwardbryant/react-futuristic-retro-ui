import { useContext } from 'react';
import { SoundContext } from '../../sounds/SoundContext';
import styles from './Button.module.css';

/**
 * Accepts all native `<button>` attributes, plus:
 *
 * @param {object} props
 * @param {'default' | 'accent' | 'ghost' | 'bracket'} [props.variant] Visual style of the button
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the button
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 * @param {boolean} [props.flicker] Adds a brightness flicker to the component
 * @param {boolean} [props.loading] Shows a loader and ignores clicks, without changing size
 */
const Button = ({
  variant = 'default',
  size = 'medium',
  blur = true,
  flicker = true,
  loading = false,
  className,
  type = 'button',
  children,
  onClick,
  onPointerEnter,
  ...rest
}) => {
  const playSound = useContext(SoundContext);

  const classes = [
    styles.Button,
    styles[variant],
    styles[size],
    blur && styles.blur,
    flicker && styles.flicker,
    loading && styles.loading,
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
      {...rest}
      {...loadingProps}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
    >
      <span>{children}</span>
    </button>
  );
};

export default Button;
