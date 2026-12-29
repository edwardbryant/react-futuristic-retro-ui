/* Whether a reading is past a threshold, on the side it warns about */
export const isPast = (reading, { value, warn }) => {
  if (warn === 'above') return reading > value;
  if (warn === 'below') return reading < value;
  return false;
};
