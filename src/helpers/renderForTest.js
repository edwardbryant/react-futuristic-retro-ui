import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { onTestFinished } from 'vitest';

/* Shows an element on the page until the test ends. Returns a function that shows another in its place. */
export const renderForTest = (element) => {
  const container = document.body.appendChild(document.createElement('div'));
  const root = createRoot(container);
  const render = (next) => flushSync(() => root.render(next));

  onTestFinished(() => {
    flushSync(() => root.unmount());
    container.remove();
  });
  render(element);
  return render;
};
