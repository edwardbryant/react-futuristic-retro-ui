import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { typeValue } from '../../helpers/typeValue';
import { useFormReset } from '../../helpers/useFormReset';
import { useNameWarning } from '../../helpers/useNameWarning';
import { CheckIcon, ChevronDownIcon, ChevronRightIcon } from '../../icons';
import { useSound } from '../../sounds/useSound';
import FieldError from '../TextInput/FieldError';
import fieldStyles from '../TextInput/TextInput.module.css';
import { findNext, findTyped, readOptions } from './options';
import { useMenu } from './useMenu';
import styles from './SingleSelect.module.css';

/* Typing letters within this time of each other searches for them together, in milliseconds */
const TYPING_MS = 600;

const OPENING_KEYS = ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '];

/**
 * A field for choosing one option from a menu, which opens when it's clicked. Matches TextInput. Give
 * it a `title`, or an `accessibleLabel` if there's no visible text. Also accepts all native `<button>`
 * attributes, such as `disabled` and `name`. `className` and `style` go on the box around it.
 *
 * @param {object} props
 * @param {(string | number | { value: string | number, label?: string, disabled?: boolean })[]} props.options The choices, in order. Use an object if the text to show is different from the value, or to stop one being chosen
 * @param {string | number} [props.value] Value of the chosen option, if your app keeps track of it. Update it in `onChange`. Use '' for none
 * @param {string | number} [props.defaultValue] Value of the option it starts with, if the field keeps track of it. None by default
 * @param {import('react').ChangeEventHandler<HTMLInputElement>} [props.onChange] Runs when a different option is chosen. Its value is `event.target.value`, which is always text
 * @param {string} [props.placeholder] Shown until an option is chosen
 * @param {import('react').ReactNode} [props.title] Says what the field is for, shown above it. Clicking it goes to the field
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title` or `<label>`
 * @param {import('react').ReactNode} [props.instructions] More help for choosing, shown between the title and the field
 * @param {'small' | 'medium' | 'large'} [props.size] Size of the text and field. Each is the same height as a TextInput or Button of that size
 * @param {number | string} [props.width] A fixed width in pixels, such as 300, or a percentage of the space around it, such as '50%'. 320 pixels by default, and never wider than that space
 * @param {boolean} [props.prompt] Shows a > before the text, like a command line
 * @param {boolean} [props.required] Stops a form being sent until an option is chosen
 * @param {import('react').ReactNode} [props.error] Says what's wrong with the choice, shown in a striped row attached under the field. Screen readers announce it when it appears. Use `true` to show only the stripes, such as when the message is somewhere else
 * @param {boolean} [props.blur] Adds a soft glow to the text, border and menu
 * @param {boolean} [props.sound] Plays a click when the menu opens and an option is chosen, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the field itself, for a `<label htmlFor>`, tests, styles or scripts. Made for you if you don't set one
 */
const SingleSelect = ({
  options,
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Select',
  title,
  accessibleLabel,
  instructions,
  size = 'medium',
  width,
  prompt = true,
  required = false,
  error,
  blur = true,
  sound = true,
  name,
  form,
  disabled = false,
  className,
  style,
  id,
  'aria-describedby': describedBy,
  onClick,
  onKeyDown,
  onBlur,
  ...rest
}, ref) => {
  const ownId = useId();
  const fieldId = id ?? ownId;
  const titleId = useId();
  const menuId = useId();
  const instructionsId = useId();
  const errorId = useId();
  const fieldRef = useRef(null);
  const menuRef = useRef(null);
  const inputRef = useRef(null);
  const typingRef = useRef({ text: '', time: 0 });
  const playSound = useSound(sound);

  const [ownValue, setOwnValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const items = readOptions(options ?? []);
  const shownValue = String(value ?? ownValue);
  const chosenIndex = items.findIndex((item) => item.value === shownValue);
  const isShown = isOpen && !disabled && items.length > 0;

  useFormReset(fieldId, setOwnValue, defaultValue);
  useNameWarning('SingleSelect', { title, accessibleLabel }, rest, fieldId);
  useMenu({ menuRef, fieldRef, isOpen: isShown, setIsOpen });

  // Scrolls only the menu. scrollIntoView could move the page too.
  useEffect(() => {
    const menu = menuRef.current;
    const option = menu.children[activeIndex];
    if (!isShown || !option) return;
    const end = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < menu.scrollTop) menu.scrollTop = option.offsetTop;
    else if (end > menu.scrollTop + menu.clientHeight) menu.scrollTop = end - menu.clientHeight;
  }, [isShown, activeIndex]);

  const getButton = () => fieldRef.current.querySelector('button');

  const open = (index) => {
    if (!isShown) playSound('click');
    setActiveIndex(index);
    setIsOpen(true);
  };

  const openAtChosen = () => open(chosenIndex >= 0 ? chosenIndex : findNext(items, -1, 1));

  const choose = (index) => {
    setIsOpen(false);
    // Anything typed after this is a new search
    typingRef.current.time = 0;
    const item = items[index];
    if (!item || item.disabled) return;
    playSound('click');
    if (item.value !== shownValue) typeValue(inputRef.current, item.value);
  };

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // Safari doesn't focus a button when it's clicked
    event.currentTarget.focus();
    if (isShown) setIsOpen(false);
    else openAtChosen();
  };

  const handleTyping = (key) => {
    const typing = typingRef.current;
    const now = Date.now();
    typing.text = now - typing.time < TYPING_MS ? typing.text + key : key;
    typing.time = now;
    open(findTyped(items, typing.text, isShown ? activeIndex : chosenIndex));
  };

  const handleKeyDown = (event) => {
    onKeyDown?.(event);
    const { key } = event;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey) return;

    // A space is part of the search while typing, such as for 'Deep space'
    const isTyping = Date.now() - typingRef.current.time < TYPING_MS;
    if (key.length === 1 && (key !== ' ' || isTyping)) {
      event.preventDefault();
      handleTyping(key);
      return;
    }

    const first = findNext(items, -1, 1);
    const last = findNext(items, items.length, -1);
    if (!isShown) {
      if (!OPENING_KEYS.includes(key)) return;
      event.preventDefault();
      if (key === 'Home') open(first);
      else if (key === 'End') open(last);
      else openAtChosen();
      return;
    }

    // Tab chooses too, like the browser's own menus, then moves on as usual
    if (key === 'Tab') {
      if (activeIndex !== chosenIndex) choose(activeIndex);
      setIsOpen(false);
      return;
    }
    const actions = {
      ArrowDown: () => setActiveIndex(findNext(items, activeIndex, 1)),
      ArrowUp: () => setActiveIndex(findNext(items, activeIndex, -1)),
      Home: () => setActiveIndex(first),
      End: () => setActiveIndex(last),
      Enter: () => choose(activeIndex),
      ' ': () => choose(activeIndex),
      Escape: () => setIsOpen(false),
    };
    if (!actions[key]) return;
    event.preventDefault();
    actions[key]();
  };

  const hasMessage = Boolean(error) && error !== true;
  const descriptionIds = [describedBy, instructions && instructionsId, hasMessage && errorId];
  const classes = [
    fieldStyles.TextInput,
    fieldStyles[`TextInput--${size}`],
    prompt && fieldStyles['TextInput--hasPrompt'],
    Boolean(error) && fieldStyles['TextInput--error'],
    blur && fieldStyles['TextInput--blur'],
    styles.SingleSelect,
    prompt && styles['SingleSelect--hasPrompt'],
    blur && styles['SingleSelect--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} style={{ width, ...style }}>
      {title && (
        <label
          id={titleId}
          htmlFor={fieldId}
          className={fieldStyles.TextInput__label}
          onClick={(event) => {
            // Only goes to the field. A label would click it, which would open the menu.
            event.preventDefault();
            getButton().focus();
          }}
        >
          {title}
        </label>
      )}
      {instructions && (
        <span id={instructionsId} className={fieldStyles.TextInput__instructions}>{instructions}</span>
      )}
      <span ref={fieldRef} className={fieldStyles.TextInput__field}>
        {prompt && <ChevronRightIcon className={fieldStyles.TextInput__prompt} />}
        {/* Holds the value for forms. Browsers go to it if it's required and empty, so it's only see-through. */}
        <input
          ref={inputRef}
          className={styles.SingleSelect__value}
          value={shownValue}
          onChange={(event) => {
            setOwnValue(event.target.value);
            onChange?.(event);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Tab') return;
            event.preventDefault();
            getButton().focus();
          }}
          name={name}
          form={form}
          required={required}
          disabled={disabled}
          inputMode="none"
          autoComplete="off"
          tabIndex={-1}
          aria-hidden="true"
        />
        <button
          aria-label={accessibleLabel}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          {...rest}
          ref={ref}
          id={fieldId}
          type="button"
          form={form}
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isShown}
          aria-controls={menuId}
          aria-activedescendant={isShown && activeIndex >= 0 ? `${menuId}-${activeIndex}` : undefined}
          aria-describedby={descriptionIds.filter(Boolean).join(' ') || undefined}
          className={`${fieldStyles.TextInput__input} ${styles.SingleSelect__button}`}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          onKeyUp={(event) => {
            // Firefox clicks a button when the space bar is let go, which would close the menu again
            if (event.key === ' ') event.preventDefault();
            rest.onKeyUp?.(event);
          }}
          onBlur={(event) => {
            setIsOpen(false);
            onBlur?.(event);
          }}
        >
          <span className={chosenIndex < 0 ? styles.SingleSelect__placeholder : styles.SingleSelect__text}>
            {items[chosenIndex]?.label ?? placeholder}
          </span>
        </button>
        <ChevronDownIcon className={styles.SingleSelect__arrow} />
      </span>
      <FieldError id={errorId} error={error} blur={blur} />
      <span
        ref={menuRef}
        id={menuId}
        popover="manual"
        role="listbox"
        aria-label={accessibleLabel ?? (title ? undefined : 'Options')}
        aria-labelledby={title && !accessibleLabel ? titleId : undefined}
        className={styles.SingleSelect__menu}
        // Keeps the focus on the field, which closes the menu when it loses it
        onMouseDown={(event) => event.preventDefault()}
      >
        {items.map((item, index) => (
          <span
            key={item.value}
            id={`${menuId}-${index}`}
            role="option"
            aria-selected={index === chosenIndex}
            aria-disabled={item.disabled || undefined}
            className={[
              styles.SingleSelect__option,
              index === activeIndex && styles['SingleSelect__option--active'],
            ]
              .filter(Boolean)
              .join(' ')}
            // Moving rather than entering, as the menu can scroll under a mouse that's still
            onPointerMove={() => {
              if (!item.disabled && index !== activeIndex) setActiveIndex(index);
            }}
            onClick={() => {
              if (!item.disabled) choose(index);
            }}
          >
            <span className={styles.SingleSelect__optionText}>{item.label}</span>
            {index === chosenIndex && <CheckIcon className={styles.SingleSelect__check} />}
          </span>
        ))}
      </span>
    </span>
  );
};

export default /* @__PURE__ */ forwardRef(SingleSelect);
