/*
 * Storybook paints the story background on this class, which the Vitest page doesn't have.
 * Without it, the color contrast checks run against white.
 */
document.body.classList.add('sb-show-main');
