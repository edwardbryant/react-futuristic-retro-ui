import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { InfoIcon } from '../../icons';
import { placeBox } from './placeBox';
import styles from './Tooltip.module.css';

/* Time to move the mouse across the gap between the icon and the box, in milliseconds */
const CLOSE_DELAY = 200;

/**
 * An info icon that shows a short explanation in a box, joined to it by a line. It opens when the
 * mouse is over the icon, when the icon has keyboard focus, or with a tap. Escape closes it. The box
 * can go past the edges of a Panel or CrtScreen, and moves to another side if there's no room. For text
 * only, as people can't reach links or buttons in it with a keyboard.
 * Also accepts all native `<span>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children The text in the box
 * @param {string} [props.label] Names the icon for screen readers, which then read the text in the box
 * @param {'top' | 'bottom' | 'left' | 'right'} [props.placement] Side of the icon to show the box on, if there's room
 * @param {boolean} [props.blur] Adds a soft glow to the icon and box
 * @param {string} [props.id] Id of the outermost element, for targeting it in tests, styles or scripts
 */
const Tooltip = ({
  children,
  label = 'More information',
  placement = 'top',
  blur = true,
  className,
  ...rest
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const boxId = useId();
  const buttonRef = useRef(null);
  const boxRef = useRef(null);
  const closeTimer = useRef(0);
  const isMouse = useRef(false);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const box = boxRef.current;
    const button = buttonRef.current;
    const place = () => placeBox(box, button.firstElementChild, placement);
    // As a popover, it's drawn above everything else, so nothing around it can cut it off
    box.showPopover();
    place();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const handlePointerDown = (event) => {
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
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', place);
    // Captures, to include scrolling inside other elements
    window.addEventListener('scroll', place, true);
    return () => {
      sizes.disconnect();
      visibility.disconnect();
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      if (box.isConnected) box.hidePopover();
    };
  }, [isOpen, placement]);

  const handlePointerEnter = (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    setIsOpen(true);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsOpen(false), CLOSE_DELAY);
  };

  // Only for the keyboard, as a tap also moves focus here, just before the click that opens it
  const handleFocus = (event) => {
    if (event.currentTarget.matches(':focus-visible')) setIsOpen(true);
  };

  // The mouse has already opened it by being there, so a click shouldn't close it
  const handleClick = () => setIsOpen((current) => isMouse.current || !current);

  const classes = [styles.Tooltip, blur && styles['Tooltip--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <span {...rest} ref={ref} className={classes}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.Tooltip__button}
        aria-label={label}
        aria-describedby={boxId}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={(event) => { isMouse.current = event.pointerType === 'mouse'; }}
        onKeyDown={() => { isMouse.current = false; }}
        onFocus={handleFocus}
        onBlur={() => setIsOpen(false)}
        onClick={handleClick}
      >
        <InfoIcon className={styles.Tooltip__icon} />
      </button>
      <span
        ref={boxRef}
        id={boxId}
        role="tooltip"
        popover="manual"
        className={styles.Tooltip__box}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {children}
      </span>
    </span>
  );
};

export default /* @__PURE__ */ forwardRef(Tooltip);
