import styles from './Crosshair.module.css';

/* Four corners, and a line from the middle of each side toward the center */
const PATH = 'M10 20V10H20M40 10H50V20M50 40V50H40M20 50H10V40M30 4V22M30 38V56M4 30H22M38 30H56';

/* A targeting mark in the center of Terrain or Planet. Isn't exported by itself. */
const Crosshair = () => (
  <svg className={styles.Crosshair} viewBox="0 0 60 60" aria-hidden="true">
    {/* The first is a dark outline, so the mark stands out from the drawing */}
    <path className={styles.Crosshair__outline} d={PATH} />
    <path d={PATH} />
  </svg>
);

export default Crosshair;
