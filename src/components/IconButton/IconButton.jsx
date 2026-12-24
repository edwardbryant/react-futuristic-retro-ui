import styles from './IconButton.module.css';

/**
 * Accepts all native `<button>` attributes, plus:
 *
 * @param {object} props
 * @param {string} props.label Describes the button to screen readers, such as 'Close'. Not shown on screen
 * @param {'square' | 'round' | 'bracket'} [props.variant] Visual style of the button
 * @param {'normal' | 'inline'} [props.size] 'inline' scales with the text around it, to sit within a line of text
 * @param {boolean} [props.blur] Adds a soft glow to the icon and border
 * @param {boolean} [props.flicker] Adds a brightness flicker to the component
 */
const IconButton = ({
  label,
  variant = 'square',
  size = 'normal',
  blur = true,
  flicker = false,
  className,
  type = 'button',
  ...rest
}) => {
  const classes = [
    styles.IconButton,
    styles[variant],
    styles[size],
    blur && styles.blur,
    flicker && styles.flicker,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      aria-label={label}
      {...rest}
    />
  );
};

export default IconButton;
