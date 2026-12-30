import { forwardRef, useId, useState } from 'react';
import { getFraction } from '../../helpers/progress';
import styles from './Fader.module.css';

/* Shared by FaderVertical and FaderHorizontal, which describe its props. Isn't exported by itself. */
const Fader = ({
  orientation,
  label,
  value,
  defaultValue,
  min = 0,
  max = 100,
  unit = '',
  formatValue = (number) => `${number}${unit}`,
  blur = true,
  id,
  className,
  style,
  onChange,
  ...rest
}, ref) => {
  const ownId = useId();
  const inputId = id ?? ownId;
  const [ownValue, setOwnValue] = useState(defaultValue ?? min);

  const shownValue = Math.min(Math.max(value ?? ownValue, min), max);
  const valueText = formatValue(shownValue);

  // Wide enough for either end of the scale, so nothing moves as the value changes
  const valueLength = Math.max(...[min, max, shownValue].map((number) => String(formatValue(number)).length));

  const handleChange = (event) => {
    setOwnValue(event.target.valueAsNumber);
    onChange?.(event);
  };

  const classes = [styles.Fader, styles[`Fader--${orientation}`], blur && styles['Fader--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      style={{ ...style, '--level': getFraction(shownValue - min, max - min), '--value-length': valueLength }}
    >
      {label && <label htmlFor={inputId} className={styles.Fader__label}>{label}</label>}
      {/* Screen readers get this from the input instead */}
      <span className={styles.Fader__value} aria-hidden="true">{valueText}</span>
      <input
        aria-valuetext={valueText}
        {...rest}
        ref={ref}
        type="range"
        id={inputId}
        min={min}
        max={max}
        value={shownValue}
        onChange={handleChange}
        className={styles.Fader__input}
      />
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Fader);
