/* global process */
import { useEffect } from 'react';

/* Bundlers replace this for each app. Without one there's no `process`, so it counts as production. */
const isDevelopment = () => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
};

/**
 * Warns in the console, only during development, about a component that screen readers can't name.
 *
 * @param {string} component The component's name
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Its visible title. Leave out if it can't have one
 * @param {string} [props.accessibleLabel]
 * @param {object} rest Its other props, as native attributes can name it too
 * @param {string} [inputId] Id of its `<input>`, which a `<label>` elsewhere on the page can name
 */
export const useNameWarning = (component, props, rest, inputId) => {
  const isNamed = Boolean(
    props.title || props.accessibleLabel || rest['aria-label'] || rest['aria-labelledby'],
  );
  const hasTitle = 'title' in props;

  useEffect(() => {
    if (isNamed || !isDevelopment()) return;
    if (inputId && document.getElementById(inputId)?.labels?.length > 0) return;
    const fix = hasTitle ? 'a `title`, or an `accessibleLabel` if there\'s no visible text' : 'an `accessibleLabel`';
    console.warn(`${component} needs ${fix}. Otherwise screen readers can't say what it's for.`);
  }, [component, isNamed, hasTitle, inputId]);
};
