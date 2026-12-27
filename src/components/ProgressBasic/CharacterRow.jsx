import { useId } from 'react';
import styles from './ProgressBasic.module.css';

/* Must match --cell in .characters, so the bar never ends partway through a character */
const CELL_WIDTH = 8;

/*
 * Repeats a character across the full width. An SVG pattern gives each one a cell of the same
 * size, even if it isn't in the display font, and needs no measuring to know how many fit.
 */
const CharacterRow = ({ character }) => {
  const patternId = useId();

  return (
    <svg className={styles.ProgressBasic__characterRow}>
      <pattern id={patternId} width={CELL_WIDTH} height="100%" patternUnits="userSpaceOnUse">
        <text x={CELL_WIDTH / 2} y="50%" textAnchor="middle" dominantBaseline="central">
          {character}
        </text>
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export default CharacterRow;
