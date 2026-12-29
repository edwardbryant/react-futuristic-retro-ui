/*
 * The line leaves the icon at 45 degrees, then runs level to the side of the box. These are how far
 * each part goes across, in pixels. The diagonal goes just as far up or down.
 */
const DIAGONAL = 24;
const LEVEL = 12;

/* The line's size and shape, for a box above and to the right. The others are mirrored in the CSS. */
export const LINE_WIDTH = DIAGONAL + LEVEL;
export const LINE_HEIGHT = DIAGONAL;
export const LINE_PATH = `M0 ${DIAGONAL}.5 L${DIAGONAL} .5 H${LINE_WIDTH}`;

/* Where the line meets the box, from its near corner. It's the middle of a box with one line of text. */
const JOIN = 19;

/* The closest that can get to the far corner, when the box has to slide along to stay in the window */
const MIN_JOIN = 8;

/* Smallest space to leave between the box and the edge of the window */
const MARGIN = 8;

/* The icon's ring crosses the diagonal 8 units from its center, on a 24 unit grid */
const RING = 8 / 24;

/* Keeps to the preferred side if there's room, or uses whichever side has more */
const pickSide = (preferred, other, size, room) =>
  (room[preferred] >= size || room[preferred] >= room[other] ? preferred : other);

/**
 * Moves the box to a corner of the icon. Uses a different corner if there's no room at the one asked
 * for, and makes the box narrower if it's too wide for either side.
 *
 * @param {HTMLElement} box
 * @param {Element} icon
 * @param {'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'} placement The corner to try first
 */
export const placeBox = (box, icon, placement) => {
  const { clientWidth, clientHeight } = document.documentElement;
  const rect = icon.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const ring = rect.width * RING;
  const [vertical, horizontal] = placement.split('-');

  // From the icon's center to the side of the box
  const across = ring + LINE_WIDTH;
  const roomAcross = {
    left: centerX - across - MARGIN,
    right: clientWidth - centerX - across - MARGIN,
  };
  // Measured at its usual width, before any narrowing
  box.style.maxWidth = '';
  const x = pickSide(horizontal, horizontal === 'left' ? 'right' : 'left', box.offsetWidth, roomAcross);
  if (box.offsetWidth > roomAcross[x]) box.style.maxWidth = `${roomAcross[x]}px`;
  const { offsetWidth: width, offsetHeight: height } = box;

  // From the icon's center to the near edge of the box
  const along = ring + DIAGONAL - JOIN;
  const roomAlong = {
    top: centerY - along - MARGIN,
    bottom: clientHeight - centerY - along - MARGIN,
  };
  const y = pickSide(vertical, vertical === 'top' ? 'bottom' : 'top', height, roomAlong);

  // If it's too tall for either, it slides back beside the icon, which the line keeps it clear of
  const overflow = Math.max(height - roomAlong[y], 0);
  const join = Math.round(JOIN + Math.min(overflow, Math.max(height - JOIN - MIN_JOIN, 0)));
  const lineY = y === 'top' ? centerY - ring - DIAGONAL : centerY + ring + DIAGONAL;

  // Whole pixels keep the line sharp
  box.style.left = `${Math.round(x === 'right' ? centerX + across : centerX - across - width)}px`;
  box.style.top = `${Math.round(y === 'bottom' ? lineY - join : lineY + join - height)}px`;
  box.style.setProperty('--join', `${join}px`);
  box.dataset.corner = `${y}-${x}`;
};
