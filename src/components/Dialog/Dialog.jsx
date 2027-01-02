import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { CloseIcon } from '../../icons';
import IconButton from '../IconButton/IconButton';
import Panel from '../Panel/Panel';
import styles from './Dialog.module.css';

/**
 * A window over the page, for a question or a short form. Nothing behind it can be used until it's
 * closed. It looks like a `Panel`, and its content scrolls if it's too tall. What's inside is made when
 * it opens and removed when it closes, so a form in it starts fresh each time. Add `autoFocus` to the
 * field or button to start on. Also accepts all native `<dialog>` attributes.
 *
 * @param {object} props
 * @param {boolean} [props.open] Whether it's showing. Your app keeps track of this
 * @param {() => void} [props.onClose] Runs when people press the close button or Escape. Set `open` to false in it. Without it, there's no close button or '[ESC] to Close' at the bottom, and Escape does nothing, so they have to use a button you provide
 * @param {import('react').ReactNode} [props.children] The content
 * @param {import('react').ReactNode} [props.title] Heading shown at the top, which also names it for screen readers
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {import('react').ReactNode} [props.footer] Shown at the bottom, such as buttons. Stays in view while the content scrolls
 * @param {'left' | 'right'} [props.footerAlign] Which side the footer's content is on
 * @param {'default' | 'accent'} [props.variant] Visual style, the same as Panel's
 * @param {number | string} [props.width] Width in pixels, or as a CSS length. 480 pixels by default, and never wider than the window
 * @param {boolean} [props.blur] Adds a soft glow to the border and title
 * @param {boolean} [props.sound] Plays the close button's sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the dialog, for targeting it in tests, styles or scripts
 */
const Dialog = ({
  open = false,
  onClose,
  children,
  title,
  accessibleLabel,
  headingLevel = 2,
  footer,
  footerAlign = 'right',
  variant = 'default',
  width,
  blur = true,
  sound = true,
  className,
  style,
  ...rest
}, ref) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const titleId = useId();
  const [isShown, setIsShown] = useState(false);
  const [canScroll, setCanScroll] = useState(false);
  const hasContent = open && isShown;

  useImperativeHandle(ref, () => dialogRef.current, []);
  useNameWarning('Dialog', { title, accessibleLabel }, rest);

  // The content is added once the dialog is showing, as autoFocus can't focus something hidden
  useEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    dialog.showModal();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- It has to come after showModal
    setIsShown(true);
    return () => {
      dialog.close();
      setIsShown(false);
    };
  }, [open]);

  // Content that scrolls needs the focus, so the arrow keys can scroll it
  useEffect(() => {
    if (!hasContent) return undefined;
    const content = contentRef.current;
    const sizes = new ResizeObserver(() => setCanScroll(content.scrollHeight > content.clientHeight));
    sizes.observe(content);
    sizes.observe(content.firstElementChild);
    return () => sizes.disconnect();
  }, [hasContent]);

  const classes = [
    styles.Dialog,
    footerAlign === 'right' && styles['Dialog--footerRight'],
    blur && styles['Dialog--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <dialog
      aria-label={accessibleLabel}
      aria-labelledby={title && !accessibleLabel ? titleId : undefined}
      {...rest}
      ref={dialogRef}
      className={classes}
      style={{ width, ...style }}
      // Escape, or the back gesture on a phone. The app closes it instead of the browser.
      onCancel={(event) => {
        // A file input in the content has an event with the same name
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose?.();
      }}
      // The browser can still close it, such as for a form with method="dialog"
      onClose={(event) => {
        const dialog = event.currentTarget;
        if (event.target !== dialog || dialog.open || !open) return;
        if (onClose) onClose();
        else dialog.showModal();
      }}
    >
      {hasContent && (
        <Panel
          // The dialog already has the name
          aria-labelledby={undefined}
          className={styles.Dialog__panel}
          variant={variant}
          blur={blur}
          headingLevel={headingLevel}
          title={title && <span id={titleId}>{title}</span>}
          actions={onClose && (
            <IconButton accessibleLabel="Close" blur={blur} sound={sound} onClick={() => onClose()}>
              <CloseIcon />
            </IconButton>
          )}
          footer={(footer || onClose) && (
            <>
              {footer && <div className={styles.Dialog__footer}>{footer}</div>}
              {onClose && (
                <div className={styles.Dialog__hint}>
                  <kbd className={styles.Dialog__key}>[ESC]</kbd> to Close
                </div>
              )}
            </>
          )}
        >
          <div
            ref={contentRef}
            className={styles.Dialog__content}
            tabIndex={canScroll ? 0 : undefined}
          >
            <div className={styles.Dialog__contentInner}>{children}</div>
          </div>
        </Panel>
      )}
    </dialog>
  );
};

export default /* @__PURE__ */ forwardRef(Dialog);
