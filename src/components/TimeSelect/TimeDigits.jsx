import { HEIGHT, drawText } from '../DigitalReadout/segments';
import styles from './TimeSelect.module.css';

/* A time such as '7:00 am', in the same digits as DigitalReadout. They can't make an m, so am and pm are text. */
const TimeDigits = ({ label, placeholder, blur }) => {
  const [digits, half] = (label ?? '--:--').split(' ');
  // Always four digits, so nothing moves when the time changes
  const { lit, unlit, width } = drawText(digits.padStart(5));

  const classes = [
    styles.TimeSelect__time,
    !label && styles['TimeSelect__time--empty'],
    blur && styles['TimeSelect__time--blur'],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <span className={styles.TimeSelect__label}>{label ?? placeholder}</span>
      <span className={classes} aria-hidden="true">
        <svg className={styles.TimeSelect__digits} viewBox={`0 0 ${width} ${HEIGHT}`}>
          <path className={styles.TimeSelect__unlit} d={unlit} />
          <path className={styles.TimeSelect__lit} d={lit} />
        </svg>
        {half && <span className={styles.TimeSelect__half}>{half}</span>}
      </span>
    </>
  );
};

export default TimeDigits;
