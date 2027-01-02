/* Gives every option a value and a label as text, whichever way it was written */
export const readOptions = (options) =>
  options.map((option) => {
    const { value, label = value, disabled = false } = typeof option === 'object' ? option : { value: option };
    return { value: String(value), label: String(label), disabled };
  });

/* The next option that can be chosen, or the same one if there are no more that way */
export const findNext = (options, from, step) => {
  for (let index = from + step; index >= 0 && index < options.length; index += step) {
    if (!options[index].disabled) return index;
  }
  return from;
};

/*
 * The option that starts with what was typed. Typing one letter again goes to the next match, unless an
 * option starts with both, such as 11:00.
 */
export const findTyped = (options, typed, from) => {
  const text = typed.toLowerCase();
  const hasMatch = options.some(({ label, disabled }) => !disabled && label.toLowerCase().startsWith(text));
  const isRepeated = [...text].every((letter) => letter === text[0]) && (text.length === 1 || !hasMatch);
  const search = isRepeated ? text[0] : text;
  const start = isRepeated ? from + 1 : from;
  const matches = options.flatMap(({ label, disabled }, index) =>
    (!disabled && label.toLowerCase().startsWith(search) ? [index] : []));
  return matches.find((index) => index >= start) ?? matches[0] ?? from;
};
