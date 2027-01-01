/*
 * Changes a text input as if the user had typed it, so onChange runs as usual. React ignores a plain
 * `input.value = ''`, so this uses the browser's own setter.
 */
export const typeValue = (input, value) => {
  const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  set.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};
