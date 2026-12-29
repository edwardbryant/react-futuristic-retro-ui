import { useEffect, useState } from 'react';
import styles from './ProgressTravel.module.css';

/* Smallest space to leave between two names, in pixels */
const GAP = 8;

const isTouching = (a, b) => a.left < b.right + GAP && b.left < a.right + GAP;

/**
 * Finds the waypoints whose names don't fit, because they'd overlap a planet's name or an earlier
 * waypoint's. Checks again whenever the space or the names change size.
 *
 * @param {import('react').RefObject<HTMLElement>} ref The outermost element
 * @param {{ name: string, after: number }[]} waypoints
 * @param {number} steps Number of dots, which affects where the waypoints are
 * @returns {string[]} The names to hide
 */
export const useCrowdedLabels = (ref, waypoints, steps) => {
  const [crowded, setCrowded] = useState([]);
  // Text rather than the array, as apps often pass a new array on each render
  const places = waypoints.map(({ name, after }) => `${after} ${name}`).join('\n');

  useEffect(() => {
    // Apps' own tests often run without a real browser, where there's nothing to measure
    if (!places || typeof ResizeObserver === 'undefined') return undefined;
    const root = ref.current;
    const planets = [...root.querySelectorAll(`.${styles.ProgressTravel__planet} > span:last-child`)];
    const labels = [...root.querySelectorAll(`.${styles.ProgressTravel__waypointLabel}`)];

    const observer = new ResizeObserver(() => {
      const shown = planets.map((planet) => planet.getBoundingClientRect());
      const hidden = labels.filter((label) => {
        const box = label.getBoundingClientRect();
        if (shown.some((other) => isTouching(box, other))) return true;
        shown.push(box);
        return false;
      }).map((label) => label.textContent);
      setCrowded((current) => (current.join('\n') === hidden.join('\n') ? current : hidden));
    });
    [root, ...planets, ...labels].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ref, places, steps]);

  return crowded;
};
