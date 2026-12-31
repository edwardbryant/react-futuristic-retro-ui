import { useEffect, useState } from 'react';
import { getFraction } from './progress';

/* Keeps track of a range input's value, unless the app does, and works out how to show it */
export const useRangeValue = ({
  inputId,
  value,
  defaultValue,
  min,
  max,
  unit = '',
  formatValue = (number) => `${number}${unit}`,
  onChange,
}) => {
  const startValue = defaultValue ?? min;
  const [ownValue, setOwnValue] = useState(startValue);
  const shownValue = Math.min(Math.max(value ?? ownValue, min), max);

  // Resetting a form doesn't run onChange, so this goes back to the start along with the other fields
  useEffect(() => {
    const handleReset = (event) => {
      if (event.defaultPrevented || document.getElementById(inputId)?.form !== event.target) return;
      setOwnValue(startValue);
    };
    // On the document, so it runs after the app's own onReset, which can cancel the reset
    document.addEventListener('reset', handleReset);
    return () => document.removeEventListener('reset', handleReset);
  }, [inputId, startValue]);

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
