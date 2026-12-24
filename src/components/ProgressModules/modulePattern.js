/* Works out the order the squares fill in and how they blink. Seeded, so it's the same on every visit. */
import { createRandom } from '../../helpers/createRandom';

const FILL_SEED = 2087;
const BLINK_SEED = 1104;

/* The share of squares that blink once full, and the seconds between each one's blinks */
const BLINK_CHANCE = 0.3;
const BLINK_MIN_SECONDS = 5;
const BLINK_MAX_SECONDS = 11;

/* Each square's place in the scattered order: 0 fills first */
export const getFillOrder = (count) => {
  const random = createRandom(FILL_SEED);
  const squares = Array.from({ length: count }, (_, index) => index);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [squares[i], squares[j]] = [squares[j], squares[i]];
  }

  const order = new Array(count);
  squares.forEach((square, place) => {
    order[square] = place;
  });
  return order;
};

/* Animation styles for the squares that blink, and undefined for the rest. Each has its own pace and start. */
export const getBlinks = (count) => {
  const random = createRandom(BLINK_SEED);
  return Array.from({ length: count }, () => {
    if (random() >= BLINK_CHANCE) return undefined;
    const period = BLINK_MIN_SECONDS + random() * (BLINK_MAX_SECONDS - BLINK_MIN_SECONDS);
    return {
      animationDuration: `${period.toFixed(2)}s`,
      animationDelay: `${(-random() * period).toFixed(2)}s`,
    };
  });
};
