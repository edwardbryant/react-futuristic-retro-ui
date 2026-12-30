/* How far to drag or scroll to turn the knob all the way, in pixels. A mouse wheel scrolls about 100 at a time. */
const DRAG_DISTANCE = 160;
const SCROLL_DISTANCE = 2000;

/* Scrolling this soon after the last time is part of the same movement, in milliseconds */
const PAUSE = 250;

/* Some mice report whole lines instead of pixels */
const LINE_HEIGHT = 33;

const getRange = (input) => Number(input.max) - Number(input.min);

/*
 * Changes the value as if the user had moved the input, so onChange runs as usual. The browser keeps
 * it between min and max, and rounds it to a step. React ignores a plain `input.value = …`, so this
 * uses the browser's own setter.
 */
const setValue = (input, value) => {
  const before = input.value;
  const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  set.call(input, String(value));
  if (input.value !== before) input.dispatchEvent(new Event('input', { bubbles: true }));
};

/* Turns the knob until the pointer is let go. Up and right are more, and down and left are less. */
export const startDrag = (event) => {
  const dial = event.currentTarget;
  const input = dial.querySelector('input');
  if (event.button !== 0 || input.disabled) return;

  const { pointerId, clientX, clientY } = event;
  const start = input.valueAsNumber;
  input.focus({ preventScroll: true });
  dial.setPointerCapture(pointerId);

  const handleMove = (move) => {
    const distance = (clientY - move.clientY) + (move.clientX - clientX);
    setValue(input, start + (distance / DRAG_DISTANCE) * getRange(input));
  };
  const handleEnd = () => {
    dial.removeEventListener('pointermove', handleMove);
    dial.removeEventListener('lostpointercapture', handleEnd);
  };
  dial.addEventListener('pointermove', handleMove);
  // Also comes when the drag is interrupted, such as by the browser
  dial.addEventListener('lostpointercapture', handleEnd);
};

/* Turns the knob when people scroll over it. Returns a function that stops listening. */
export const listenForScroll = (dial) => {
  const input = dial.querySelector('input');
  let lastPageScroll = -Infinity;
  let lastTurn = -Infinity;
  let exact = 0;

  const handleWheel = (event) => {
    const now = event.timeStamp;

    // If the page is already scrolling when the knob arrives under the mouse, lets it carry on
    const isPageScroll = !dial.contains(event.target) || now - lastPageScroll < PAUSE;
    // With Ctrl, it's a zoom
    if (isPageScroll || input.disabled || event.ctrlKey || !event.deltaY) {
      if (isPageScroll) lastPageScroll = now;
      return;
    }
    event.preventDefault();

    // Keeps the exact value between events, as each may be too small to reach the next step
    if (now - lastTurn > PAUSE) exact = input.valueAsNumber;
    lastTurn = now;
    const distance = event.deltaMode === 1 ? event.deltaY * LINE_HEIGHT : event.deltaY;
    exact -= (distance / SCROLL_DISTANCE) * getRange(input);
    exact = Math.min(Math.max(exact, Number(input.min)), Number(input.max));
    setValue(input, exact);
  };

  // React's own onWheel can't stop the page from scrolling
  window.addEventListener('wheel', handleWheel, { passive: false });
  return () => window.removeEventListener('wheel', handleWheel);
};
