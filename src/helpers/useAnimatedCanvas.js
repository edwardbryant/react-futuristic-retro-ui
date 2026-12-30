import { useEffect, useRef } from 'react';
import { animateOnScreen } from './animateOnScreen';
import { useReducedMotion } from './useReducedMotion';

/* How quickly it eases to a new speed. At 2, it's nearly there after 2 seconds. */
const EASING = 2;

/*
 * Keeps a canvas drawn as it moves, or its size or color changes. Returns a ref for the canvas.
 * `draw` gets the canvas, its CSS color, and the distance traveled, which goes up by `speed` each
 * second. It needs `useCallback`, as a new function starts it again. The canvas needs `transition:
 * color 1ms` in its CSS. That's too short to see, but the end of it shows that the theme changed.
 */
export const useAnimatedCanvas = (draw, speed) => {
  const canvasRef = useRef(null);
  const distanceRef = useRef(0);
  const shownSpeedRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const targetSpeed = speed || 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    const redraw = () => draw(canvas, {
      distance: distanceRef.current,
      color: getComputedStyle(canvas).color,
    });

    // Matches the drawing to the size of the box, so the lines stay sharp
    const observer = new ResizeObserver(() => {
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      redraw();
    });
    observer.observe(canvas);
    canvas.addEventListener('transitionend', redraw);

    let previous;
    const stop = reducedMotion
      ? undefined
      : animateOnScreen(canvas, (now) => {
        // Carries on from the same place after a pause, such as being off screen
        const elapsed = previous === undefined ? 0 : Math.min(0.1, (now - previous) / 1000);
        previous = now;

        // Starts at full speed, then eases to any new one
        const shown = shownSpeedRef.current ?? targetSpeed;
        const eased = shown + (targetSpeed - shown) * Math.min(1, elapsed * EASING);
        shownSpeedRef.current = Math.abs(targetSpeed - eased) < 0.001 ? targetSpeed : eased;
        distanceRef.current += elapsed * shownSpeedRef.current;
        redraw();

        // Once it's stopped, there's nothing to draw until something changes
        return targetSpeed !== 0 || shownSpeedRef.current !== 0;
      });

    return () => {
      stop?.();
      observer.disconnect();
      canvas.removeEventListener('transitionend', redraw);
    };
  }, [draw, reducedMotion, targetSpeed]);

  return canvasRef;
};
