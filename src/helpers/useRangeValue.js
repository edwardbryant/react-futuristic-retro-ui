import { useState } from 'react';
import { getFraction } from './progress';

/* Keeps track of a range input's value, unless the app does, and works out how to show it */
export const useRangeValue = ({
  value,
  defaultValue,
  min,
  max,
  unit = '',
  formatValue = (number) => `${number}${unit}`,
  onChange,
}) => {
  const [ownValue, setOwnValue] = useState(defaultValue ?? min);
  const shownValue = Math.min(Math.max(value ?? ownValue, min), max);

  return {
    shownValue,
    // From 0 to 1
    level: getFraction(shownValue - min, max - min),
    valueText: formatValue(shownValue),
    // Wide enough for either end of the scale, so nothing moves as the value changes
    valueLength: Math.max(...[min, max, shownValue].map((number) => String(formatValue(number)).length)),
    handleChange: (event) => {
      setOwnValue(event.target.valueAsNumber);
      onChange?.(event);
    },
  };
};
