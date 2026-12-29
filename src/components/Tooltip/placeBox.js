/* Length of the line between the icon and the box. Must match --line-length in Tooltip.module.css */
const LINE_LENGTH = 16;

/* Smallest space to leave between the box and the edge of the window */
const MARGIN = 8;

/* The icon is drawn on a 24 unit grid, with 2 empty units around it */
const ICON_INSET = 2 / 24;

const OPPOSITES = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

/**
 * Moves the box beside the icon, on the first side with room for it: the one asked for, the one
 * opposite, then above or below. The line always points at the middle of the icon, even when the
 * box has to shift along to stay in the window.
 *
 * @param {HTMLElement} box
 * @param {Element} icon
 * @param {'top' | 'bottom' | 'left' | 'right'} placement The side to try first
 */
export const placeBox = (box, icon, placement) => {
  const { clientWidth, clientHeight } = document.documentElement;
  const { offsetWidth: width, offsetHeight: height } = box;
  const rect = icon.getBoundingClientRect();
  const inset = rect.width * ICON_INSET;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  // Where the box's near corner goes on each side
  const spots = {
    top: rect.top + inset - LINE_LENGTH - height,
    bottom: rect.bottom - inset + LINE_LENGTH,
    left: rect.left + inset - LINE_LENGTH - width,
    right: rect.right - inset + LINE_LENGTH,
  };
  const fits = {
    top: spots.top >= MARGIN,
    bottom: spots.bottom + height <= clientHeight - MARGIN,
    left: spots.left >= MARGIN,
    right: spots.right + width <= clientWidth - MARGIN,
  };
  const side = [placement, OPPOSITES[placement], 'top', 'bottom'].find((name) => fits[name]) ?? 'bottom';

  const isVertical = side === 'top' || side === 'bottom';
  const left = isVertical ? clamp(centerX - width / 2, MARGIN, clientWidth - MARGIN - width) : spots[side];
  const top = isVertical ? spots[side] : clamp(centerY - height / 2, MARGIN, clientHeight - MARGIN - height);

  box.dataset.side = side;
  box.style.left = `${left}px`;
  box.style.top = `${top}px`;
  box.style.setProperty('--line-offset', `${isVertical ? centerX - left : centerY - top}px`);
};
