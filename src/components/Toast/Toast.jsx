import { forwardRef, useEffect, useRef } from 'react';
import { CloseIcon } from '../../icons';
import { useSound } from '../../sounds/useSound';
import styles from './Toast.module.css';

/* Longer gaps between frames than this, in milliseconds, aren't counted in full */
const LONGEST_FRAME_MS = 250;

/**
 * A short message that something happened, with a blinking dot. It has a close button, or a small timer
 * if it has a `duration`. The parts that can be clicked invert when the mouse is over them. It doesn't
 * hide itself: your app shows it, and removes it in `onClose`. Also accepts all native `<div>`
 * attributes. To show toasts in a corner of the window, use `ToastStack`.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The message. Keep it to a few words
 * @param {import('react').MouseEventHandler<HTMLButtonElement>} [props.onClick] Runs when the message is clicked, and makes it a button. Doesn't close the toast
 * @param {() => void} [props.onClose] Runs when the close button is clicked, or when the time is up. Remove the toast in it. Without it, there's no close button
 * @param {number} [props.duration] How long until it closes by itself, in milliseconds. Shows a timer instead of the close button. The time stops while the mouse or keyboard focus is on it, or the browser tab is hidden
 * @param {'default' | 'accent'} [props.variant] Visual style. 'accent' has diagonal stripes, to stand out more
 * @param {boolean} [props.active] Blinks the dot. Set to false for a dim, steady one, such as once the message has been read
 * @param {boolean} [props.blur] Adds a soft glow to the border, dot and text
 * @param {boolean} [props.sound] Plays sounds for its buttons, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the toast, for targeting it in tests, styles or scripts
 */
const Toast = ({
  children,
  onClick,
  onClose,
  duration,
  variant = 'default',
  active = true,
  blur = true,
  sound = true,
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...rest
}, ref) => {
  const playSound = useSound(sound);
  const timeLeftRef = useRef(null);
  const holdRef = useRef({ pointer: false, focus: false });
  const onCloseRef = useRef(onClose);
  const isTimed = duration > 0;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  /*
   * Counts the time and draws it on the ring in each frame, so the two always agree. It isn't a CSS
   * animation, as apps and testing tools often shorten or skip those, which would close it too soon.
   */
  useEffect(() => {
    if (!isTimed) return undefined;
    let elapsed = 0;
    let last = performance.now();
    let frame;
    const count = (now) => {
      // Frames stop while the tab is hidden. The limit keeps that time from being counted.
      const passed = Math.min(Math.max(now - last, 0), LONGEST_FRAME_MS);
      last = now;
      if (!holdRef.current.pointer && !holdRef.current.focus) elapsed += passed;
      timeLeftRef.current.style.strokeDashoffset = -Math.min(elapsed / duration, 1);
      if (elapsed < duration) frame = requestAnimationFrame(count);
      else onCloseRef.current?.();
    };
    frame = requestAnimationFrame(count);
    return () => cancelAnimationFrame(frame);
  }, [isTimed, duration]);

  const classes = [
    styles.Toast,
    styles[`Toast--${variant}`],
    active && styles['Toast--active'],
    blur && styles['Toast--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const getButtonProps = (handleClick) => ({
    type: 'button',
    onClick: (event) => {
      playSound('click');
      handleClick(event);
    },
    // Touch screens report a tap as a hover, so only a mouse makes the hover sound
    onPointerEnter: (event) => event.pointerType === 'mouse' && playSound('hover'),
  });

  const Message = onClick ? 'button' : 'div';

  return (
    <div
      role="status"
      {...rest}
      ref={ref}
      className={classes}
      onPointerEnter={(event) => {
        holdRef.current.pointer = true;
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        holdRef.current.pointer = false;
        onPointerLeave?.(event);
      }}
      onFocus={(event) => {
        // Only for the keyboard, as a click leaves the focus behind when the mouse moves away
        holdRef.current.focus = event.target.matches(':focus-visible');
        onFocus?.(event);
      }}
      onBlur={(event) => {
        holdRef.current.focus = false;
        onBlur?.(event);
      }}
    >
      <Message className={styles.Toast__message} {...(onClick && getButtonProps(onClick))}>
        <span className={styles.Toast__label}>
          <span className={styles.Toast__dot} />
          <span className={styles.Toast__text}>{children}</span>
        </span>
      </Message>
      {isTimed && (
        <span className={styles.Toast__end}>
          <svg className={styles.Toast__timer} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <circle className={styles.Toast__track} cx="10" cy="10" r="7" />
            <circle ref={timeLeftRef} className={styles.Toast__timeLeft} cx="10" cy="10" r="7" pathLength="1" />
          </svg>
        </span>
      )}
      {!isTimed && onClose && (
        <button
          className={`${styles.Toast__end} ${styles.Toast__close}`}
          aria-label="Close"
          {...getButtonProps(() => onClose())}
        >
          <CloseIcon width={24} height={24} />
        </button>
      )}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Toast);
