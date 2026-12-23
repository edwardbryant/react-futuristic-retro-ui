import styles from './Button.module.css';

/**
 * Accepts all native `<button>` attributes, plus:
 *
 * @param {object} props
 * @param {'default' | 'accent' | 'ghost' | 'bracket'} [props.variant] Visual style of the button
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the button
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 */
const Button = ({
  variant = 'default',
  size = 'medium',
  blur = true,
  className,
  type = 'button',
  children,
  ...rest
}) => {
  const classes = [
    styles.Button,
    styles[variant],
    styles[size],
    blur && styles.blur,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      {...rest}
    >
      <span>{children}</span>
    </button>
  );
};

export default Button;
