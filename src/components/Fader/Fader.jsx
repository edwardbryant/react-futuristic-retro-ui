import { forwardRef, useId } from 'react';
import { useRangeValue } from '../../helpers/useRangeValue';
import styles from './Fader.module.css';

/* Shared by FaderVertical and FaderHorizontal, which describe its props. Isn't exported by itself. */
const Fader = ({
  orientation,
  label,
  value,
  defaultValue,
  min = 0,
  max = 100,
  unit,
  formatValue,
  blur = true,
  id,
  className,
  style,
  onChange,
  ...rest
}, ref) => {
  const ownId = useId();
  const inputId = id ?? ownId;
  const { shownValue, level, valueText, valueLength, handleChange } = useRangeValue({
    value, defaultValue, min, max, unit, formatValue, onChange,
  });

  const classes = [styles.Fader, styles[`Fader--${orientation}`], blur && styles['Fader--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      style={{ ...style, '--level': level, '--value-length': valueLength }}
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
