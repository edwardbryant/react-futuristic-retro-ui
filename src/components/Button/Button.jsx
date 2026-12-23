import styles from './Button.module.css';

/**
 * Accepts all native `<button>` attributes, plus:
 *
 * @param {object} props
 * @param {'default' | 'secondary'} [props.variant] Visual style of the button
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the button
 */
const Button = ({
  variant = 'default',
  size = 'large',
  className,
  type = 'button',
  ...rest
}) => {
  const classes = [styles.Button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      {...rest}
    />
  );
};

export default Button;
