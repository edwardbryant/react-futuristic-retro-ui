import { forwardRef, useRef } from 'react';
import { ChevronRightIcon, CloseIcon } from '../../icons';
import { IconButton } from '../IconButton';
import styles from './TextInput.module.css';

/*
 * Empties the field as if the user had deleted the text, so onChange runs as usual. React ignores
 * a plain `input.value = ''`, so this uses the browser's own setter.
 */
const clearInput = (input) => {
  const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  set.call(input, '');
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.focus();
};

/* Only the large field has room for the full-size square button */
const getClearButtonProps = (size) =>
  size === 'large' ? { variant: 'square' } : { variant: 'bracket', size: 'inline' };

/**
 * A single-line text field. Give it a `<label>`, or an `aria-label` if there's no visible one.
 * Also accepts all native `<input>` attributes. `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the text and field. Each is the same height as a Button of that size
 * @param {number | string} [props.width] A fixed width in pixels, such as 300, or a percentage of the space around it, such as '50%'. 320 pixels by default, and never wider than that space
 * @param {boolean} [props.prompt] Shows a > before the text, like a command line
 * @param {boolean} [props.clearable] Adds a button at the right end that clears the text. It's hidden while the field is empty, read-only or disabled
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 * @param {boolean} [props.sound] Plays sounds for the clear button, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the `<input>` itself, for its label's `htmlFor`, tests, styles or scripts
 */
const TextInput = ({
  size = 'medium',
  width,
  prompt = true,
  clearable = false,
  blur = true,
  sound = true,
  className,
  style,
  type = 'text',
  placeholder,
  ...rest
}, ref) => {
  const wrapperRef = useRef(null);
  const classes = [
    styles.TextInput,
    styles[`TextInput--${size}`],
    prompt && styles['TextInput--hasPrompt'],
    clearable && styles['TextInput--clearable'],
    blur && styles['TextInput--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span ref={wrapperRef} className={classes} style={{ width, ...style }}>
      {prompt && <ChevronRightIcon className={styles.TextInput__prompt} />}
      {/* The CSS uses the placeholder to tell when a clearable field is empty, so it always has one */}
      <input
        type={type}
        placeholder={clearable ? placeholder || ' ' : placeholder}
        {...rest}
        ref={ref}
        className={styles.TextInput__input}
      />
      {clearable && (
        <span className={styles.TextInput__clear}>
          <IconButton
            {...getClearButtonProps(size)}
            label="Clear"
            blur={blur}
            sound={sound}
            onClick={() => clearInput(wrapperRef.current.querySelector('input'))}
          >
            <CloseIcon />
          </IconButton>
        </span>
      )}
    </span>
  );
};

export default /* @__PURE__ */ forwardRef(TextInput);
