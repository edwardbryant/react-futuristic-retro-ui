import styles from './Background.module.css';

const COLUMNS = 12;
const ROWS = 7;

/* The floor's left and right edges at the horizon and at the bottom, as percentages of the width */
const HORIZON = { left: 20, right: 80 };
const BOTTOM = { left: -2, right: 102 };

/* How much wider the floor looks at the bottom than at the horizon, as it's that much closer */
const SCALE = (BOTTOM.right - BOTTOM.left) / (HORIZON.right - HORIZON.left);

const between = (start, end, amount) => start + (end - start) * amount;

const columnLines = Array.from({ length: COLUMNS + 1 }, (_, index) => {
  const top = between(HORIZON.left, HORIZON.right, index / COLUMNS);
  const bottom = between(BOTTOM.left, BOTTOM.right, index / COLUMNS);
  return `M${top.toFixed(2)} 0L${bottom.toFixed(2)} 100`;
});

/* Rows are evenly spaced on the floor, so they look farther apart as they get closer */
const rowLines = Array.from({ length: ROWS + 1 }, (_, index) => {
  const distance = between(1, 1 / SCALE, index / ROWS);
  const amount = (1 / distance - 1) / (SCALE - 1);
  const left = between(HORIZON.left, BOTTOM.left, amount);
  const right = between(HORIZON.right, BOTTOM.right, amount);
  return `M${left.toFixed(2)} ${(amount * 100).toFixed(2)}H${right.toFixed(2)}`;
});

const PATH = [...columnLines, ...rowLines].join('');

/* A floor that stretches away to a horizon. The lines keep the same thickness at any size. */
const FloorGrid = () => (
  <svg
    className={styles.Background__floor}
    viewBox="0 -1 100 101"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d={PATH} vectorEffect="non-scaling-stroke" />
  </svg>
);

export default FloorGrid;
