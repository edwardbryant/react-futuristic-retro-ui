import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { ChevronRightIcon, CloseIcon, WarningIcon } from '../../icons';
import { IconButton } from '../IconButton';
import { PulsatingText } from '../PulsatingText';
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

/* How long the error takes to slide away, in milliseconds. Must match .TextInput__errorSlide. */
const SLIDE_MS = 200;

/* Only the large field has room for the full-size square button */
const getClearButtonProps = (size) =>
  size === 'large' ? { variant: 'square' } : { variant: 'bracket', size: 'inline' };

/**
 * A single-line text field. Give it a `title`, or an `accessibleLabel` if there's no
 * visible text.
 * Also accepts all native `<input>` attributes. `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Says what the field is for, shown above it. Clicking it goes to the field
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title` or `<label>`
 * @param {import('react').ReactNode} [props.instructions] More help for filling in the field, shown between the title and the field
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the text and field. Each is the same height as a Button of that size
 * @param {number | string} [props.width] A fixed width in pixels, such as 300, or a percentage of the space around it, such as '50%'. 320 pixels by default, and never wider than that space
 * @param {boolean} [props.prompt] Shows a > before the text, like a command line
 * @param {boolean} [props.clearable] Adds a button at the right end that clears the text. It's hidden while the field is empty, read-only or disabled
 * @param {import('react').ReactNode} [props.error] Says what's wrong with the text, shown in a striped row attached under the field. Screen readers announce it when it appears. Use `true` to show only the stripes, such as when the message is somewhere else
 * @param {boolean} [props.blur] Adds a soft glow to the text and border
 * @param {boolean} [props.sound] Plays sounds for the clear button, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the `<input>` itself, for a `<label htmlFor>`, tests, styles or scripts. Made for you if you don't set one
 */
const TextInput = ({
  title,
  accessibleLabel,
  instructions,
  size = 'medium',
  width,
  prompt = true,
  clearable = false,
  error,
  blur = true,
  sound = true,
  className,
  style,
  type = 'text',
  placeholder,
  id,
  'aria-describedby': describedBy,
  ...rest
}, ref) => {
  const fieldRef = useRef(null);
  const ownId = useId();
  const inputId = id ?? ownId;
  const instructionsId = useId();
  const errorId = useId();
  const hasMessage = Boolean(error) && error !== true;

  // Keeps the last error after it's cleared, to show while it slides away
  const [lastError, setLastError] = useState(null);
  if (error && lastError !== error) setLastError(error);
  const isClosing = !error && lastError !== null;
  const shownError = error || lastError;

  // A timer rather than the transition's end event, which doesn't come if there's no transition
  useEffect(() => {
    if (!isClosing) return undefined;
    const timer = setTimeout(() => setLastError(null), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [isClosing]);

  useNameWarning('TextInput', { title, accessibleLabel }, rest, inputId);

  const descriptionIds = [describedBy, instructions && instructionsId, hasMessage && errorId];
  const classes = [
    styles.TextInput,
    styles[`TextInput--${size}`],
    prompt && styles['TextInput--hasPrompt'],
    clearable && styles['TextInput--clearable'],
    Boolean(error) && styles['TextInput--error'],
    blur && styles['TextInput--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} style={{ width, ...style }}>
      {title && <label htmlFor={inputId} className={styles.TextInput__label}>{title}</label>}
      {instructions && (
        <span id={instructionsId} className={styles.TextInput__instructions}>{instructions}</span>
      )}
      <span ref={fieldRef} className={styles.TextInput__field}>
        {prompt && <ChevronRightIcon className={styles.TextInput__prompt} />}
        {/* The CSS uses the placeholder to tell when a clearable field is empty, so it always has one */}
        <input
          type={type}
          placeholder={clearable ? placeholder || ' ' : placeholder}
          aria-label={accessibleLabel}
          aria-invalid={error ? true : undefined}
          {...rest}
          ref={ref}
          id={inputId}
          aria-describedby={descriptionIds.filter(Boolean).join(' ') || undefined}
          className={styles.TextInput__input}
        />
        {clearable && (
          <span className={styles.TextInput__clear}>
            <IconButton
              {...getClearButtonProps(size)}
              accessibleLabel="Clear"
              blur={blur}
              sound={sound}
              onClick={() => clearInput(fieldRef.current.querySelector('input'))}
            >
              <CloseIcon />
            </IconButton>
          </span>
        )}
      </span>
      {shownError && (
        <span
          className={`${styles.TextInput__errorSlide} ${isClosing ? styles['TextInput__errorSlide--closing'] : ''}`.trim()}
          aria-hidden={isClosing || undefined}
        >
          {shownError === true ? (
            <span className={`${styles.TextInput__error} ${styles['TextInput__error--empty']}`} />
          ) : (
            <span id={errorId} className={styles.TextInput__error} role={isClosing ? undefined : 'alert'}>
              <PulsatingText blur={blur} className={styles.TextInput__errorMessage}>
                <WarningIcon className={styles.TextInput__errorIcon} />
                <span className={styles.TextInput__errorText}>{shownError}</span>
              </PulsatingText>
            </span>
          )}
        </span>
      )}
    </span>
  );
};

export default /* @__PURE__ */ forwardRef(TextInput);
