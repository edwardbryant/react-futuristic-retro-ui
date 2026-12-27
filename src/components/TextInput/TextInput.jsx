import { useRef } from 'react';
import { CloseIcon } from '../../icons';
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

/**
 * A single-line text field. Give it a `<label>`, or an `aria-label` if there's no visible one.
 * Also accepts all native `<input>` attributes.
 *
 * @param {object} props
 * @param {number | string} [props.width] A fixed width in pixels, such as 300, or a percentage of the space around it, such as '50%'. 320 pixels by default, and never wider than that space
 * @param {boolean} [props.clearable] Adds a button at the right end that clears the text. It's hidden while the field is empty, read-only or disabled
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 * @param {boolean} [props.sound] Plays sounds for the clear button, when inside a `SoundProvider`. Set to false to turn them off
 */
const TextInput = ({
  width,
  clearable = false,
  blur = true,
  sound = true,
  className,
  style,
  type = 'text',
  placeholder,
  ...rest
}) => {
  const wrapperRef = useRef(null);
  const outerStyle = { width, ...style };
  const inputClasses = [styles.TextInput, blur && styles.blur];

  if (!clearable) {
    return (
      <input
        type={type}
        placeholder={placeholder}
        {...rest}
        className={[...inputClasses, className].filter(Boolean).join(' ')}
        style={outerStyle}
      />
    );
  }

  return (
    <span
      ref={wrapperRef}
      className={[styles.clearable, className].filter(Boolean).join(' ')}
      style={outerStyle}
    >
      {/* The CSS uses the placeholder to tell when the field is empty, so there's always one */}
      <input
        type={type}
        placeholder={placeholder || ' '}
        {...rest}
        className={inputClasses.filter(Boolean).join(' ')}
      />
      <span className={styles.clear}>
        <IconButton
          label="Clear"
          variant="bracket"
          size="inline"
          blur={blur}
          sound={sound}
          onClick={() => clearInput(wrapperRef.current.querySelector('input'))}
        >
          <CloseIcon />
        </IconButton>
      </span>
    </span>
  );
};

export default TextInput;
