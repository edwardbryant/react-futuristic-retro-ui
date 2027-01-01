import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import Toast from '../Toast/Toast';
import styles from './ToastStack.module.css';

/**
 * Shows a list of `Toast`s in a corner of the window, over the page. Once it's full, newer ones wait for
 * room, and their time doesn't start until they're shown. `useToasts` can keep the list for you. Leave
 * it on the page while it's empty, as screen readers only announce what's added to something already
 * there. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {(Omit<ToastProps, 'id' | 'children' | 'onClose'> & { id: string | number, message: import('react').ReactNode })[]} props.toasts The toasts, oldest first. Each has its own `id` and a `message`, and can have any of `Toast`'s other props, such as `duration`, `variant` and `onClick`
 * @param {(id: string | number) => void} props.onClose Runs when a toast is closed or its time is up, with its `id`. Remove it from `toasts` in it
 * @param {'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'} [props.position] Which corner it's in
 * @param {number} [props.limit] The most to show at once
 * @param {string} [props.accessibleLabel] Names the list for screen readers. Isn't shown on screen
 * @param {string} [props.id] Id of the list, for targeting it in tests, styles or scripts
 */
const ToastStack = ({
  toasts,
  onClose,
  position = 'top-right',
  limit = 3,
  accessibleLabel = 'Notifications',
  className,
  onFocus,
  onBlur,
  ...rest
}, ref) => {
  const stackRef = useRef(null);
  const outsideRef = useRef(null);
  const hasFocusRef = useRef(false);
  const shown = toasts.slice(0, limit);
  const [down, across] = position.split('-');

  useImperativeHandle(ref, () => stackRef.current, []);

  // Removing a toast would lose the keyboard focus if it's on it. Goes to the next one, or back to the page.
  useEffect(() => {
    if (!hasFocusRef.current || document.activeElement !== document.body) return;
    hasFocusRef.current = false;
    const next = stackRef.current.querySelector('button') ?? outsideRef.current;
    next?.focus();
  }, [toasts]);

  const classes = [
    styles.ToastStack,
    styles[`ToastStack--${down}`],
    styles[`ToastStack--${across}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      // A log is announced as it's added to, without interrupting
      role="log"
      aria-label={accessibleLabel}
      {...rest}
      ref={stackRef}
      className={classes}
      onFocus={(event) => {
        const from = event.relatedTarget;
        if (from && !event.currentTarget.contains(from)) outsideRef.current = from;
        hasFocusRef.current = true;
        onFocus?.(event);
      }}
      // React doesn't send this for an element it's removing, so the focus still counts as being here
      onBlur={(event) => {
        hasFocusRef.current = false;
        onBlur?.(event);
      }}
    >
      {shown.map(({ id, message, ...toast }) => (
        <Toast
          key={id}
          {...toast}
          // The list announces it instead
          role={undefined}
          onClose={() => onClose?.(id)}
        >
          {message}
        </Toast>
      ))}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(ToastStack);
