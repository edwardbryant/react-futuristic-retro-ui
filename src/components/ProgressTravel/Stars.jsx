import { useId } from 'react';
import { createRandom } from '../../helpers/createRandom';
import styles from './ProgressTravel.module.css';

const TILE_HEIGHT = 120;

/* Seeded, so the stars are the same on every visit */
const createStars = (seed, count, tileWidth) => {
  const random = createRandom(seed);
  return Array.from({ length: count }, () => ({
    x: Math.floor(random() * (tileWidth - 2)),
    y: Math.floor(random() * (TILE_HEIGHT - 2)),
  }));
};

/* The smaller stars drift slower, so they look farther away */
const LAYERS = [
  { name: 'far', size: 1, tileWidth: 300, seconds: 40, stars: createStars(3021, 42, 300) },
  { name: 'near', size: 2, tileWidth: 420, seconds: 24, stars: createStars(4177, 26, 420) },
];

/*
 * Dim stars that drift from right to left behind the ship. Each layer is one tile wider than
 * the space it fills, and slides left by exactly one tile, so it repeats without a jump.
 */
const Stars = () => {
  const id = useId();

  return (
    <div className={styles.ProgressTravel__stars} aria-hidden="true">
      {LAYERS.map(({ name, size, tileWidth, seconds, stars }) => (
        <svg
          key={name}
          className={styles.ProgressTravel__starLayer}
          style={{ '--tile-width': `${tileWidth}px`, animationDuration: `${seconds}s` }}
        >
          <pattern
            id={`${id}-${name}`}
            width={tileWidth}
            height={TILE_HEIGHT}
            patternUnits="userSpaceOnUse"
          >
            {stars.map(({ x, y }, index) => (
              <rect key={index} x={x} y={y} width={size} height={size} />
            ))}
          </pattern>
          <rect width="100%" height="100%" fill={`url(#${id}-${name})`} />
        </svg>
      ))}
    </div>
  );
};

export default Stars;
