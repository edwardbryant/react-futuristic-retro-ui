import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { InfoIcon } from '../../icons';
import { LINE_HEIGHT, LINE_PATH, LINE_WIDTH, placeBox } from './placeBox';
import styles from './Tooltip.module.css';

/**
 * An info icon that shows a short explanation in a box, joined to it by a line. Clicking or tapping
 * the icon opens and closes it. It also closes with Escape, or when people click or move the focus
 * elsewhere. The box can go past the edges of a Panel or CrtScreen, and moves to another corner of
 * the icon if there's no room.
 * Also accepts all native `<span>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children The text in the box
 * @param {string} [props.accessibleLabel] Names the icon for screen readers, which then read the text in the box
 * @param {'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'} [props.placement] Corner of the icon to show the box at, if there's room
 * @param {boolean} [props.pulse] Runs a bright pulse along the line every 2 seconds, while the box is open
 * @param {boolean} [props.blur] Adds a soft glow to the icon and box
 * @param {string} [props.id] Id of the outermost element, for targeting it in tests, styles or scripts
 */
const Tooltip = ({
  children,
  accessibleLabel = 'More information',
  placement = 'top-right',
  pulse = true,
  blur = true,
  className,
  ...rest
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const boxId = useId();
  const buttonRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const box = boxRef.current;
    const button = buttonRef.current;
    const place = () => placeBox(box, button.firstElementChild, placement);
    // As a popover, it's drawn above everything else, so nothing around it can cut it off
    box.showPopover();
    place();

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      // Stops the same press closing a Dialog around it
      event.preventDefault();
      // Otherwise the focus would be lost along with the box, such as from a link in it
      if (box.contains(document.activeElement)) button.focus();
      setIsOpen(false);
    };
    const closeFromOutside = (event) => {
      if (!button.contains(event.target) && !box.contains(event.target)) setIsOpen(false);
    };
    const sizes = new ResizeObserver(place);
    sizes.observe(box);
    // Closes it if the icon is scrolled out of sight
    let wasSeen = false;
    const visibility = new IntersectionObserver(([{ isIntersecting }]) => {
      if (wasSeen && !isIntersecting) setIsOpen(false);
      wasSeen = isIntersecting;
    });
    visibility.observe(button);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', closeFromOutside);
    document.addEventListener('focusin', closeFromOutside);
    window.addEventListener('resize', place);
    // Captures, to include scrolling inside other elements
    window.addEventListener('scroll', place, true);
    return () => {
      sizes.disconnect();
      visibility.disconnect();
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', closeFromOutside);
      document.removeEventListener('focusin', closeFromOutside);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      if (box.isConnected) box.hidePopover();
    };
  }, [isOpen, placement]);

  const classes = [styles.Tooltip, blur && styles['Tooltip--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <span {...rest} ref={ref} className={classes}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.Tooltip__button}
        aria-label={accessibleLabel}
        aria-describedby={boxId}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <InfoIcon className={styles.Tooltip__icon} />
      </button>
      <span
        ref={boxRef}
        id={boxId}
        popover="manual"
        className={styles.Tooltip__box}
      >
        <svg className={styles.Tooltip__line} width={LINE_WIDTH} height={LINE_HEIGHT} aria-hidden="true">
          <path d={LINE_PATH} />
          {pulse && <path d={LINE_PATH} className={styles.Tooltip__pulse} />}
        </svg>
        {children}
      </span>
    </span>
  );
};

export default /* @__PURE__ */ forwardRef(Tooltip);
