import styles from './TextInput.module.css';

/**
 * A single-line text field. Give it a `<label>`, or an `aria-label` if there's no visible one.
 * Also accepts all native `<input>` attributes.
 *
 * @param {object} props
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 */
const TextInput = ({
  blur = true,
  className,
  type = 'text',
  ...rest
}) => {
  const classes = [styles.TextInput, blur && styles.blur, className].filter(Boolean).join(' ');

  return <input type={type} {...rest} className={classes} />;
};

export default TextInput;
