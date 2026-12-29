import { forwardRef } from 'react';
import FloorGrid from './FloorGrid';
import styles from './Background.module.css';

/* Class names can't start a modifier with a number */
const getVariantClass = (variant) => (variant === '3d-grid' ? 'grid3d' : variant);

/**
 * Draws a faint pattern behind its content, for a whole page or a section. The pattern follows
 * the theme and is see-through, so it goes on top of any background color. For a Panel, use the
 * Panel's own `background` prop instead.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] Shown on top of the pattern
 * @param {'grid' | 'dots' | 'stars' | '3d-grid'} [props.variant] The pattern to draw. '3d-grid' is a floor along the bottom, and the others fill the whole area
 * @param {100 | 200 | 300 | 400 | 500 | 600} [props.shade] Which of the theme's colors to draw the pattern in, from 100 (brightest) to 600 (darkest). 500 by default. Text is harder to read over the brighter ones
 * @param {boolean} [props.fullPage] Makes it at least as tall as the window, for a page's background. Leave off inside a CrtScreen
 * @param {string} [props.id] Id of the background, for targeting it in tests, styles or scripts
 */
const Background = ({
  children,
  variant = 'grid',
  shade = 500,
  fullPage = false,
  className,
  style,
  ...rest
}, ref) => {
  const classes = [
    styles.Background,
    styles[`Background--${getVariantClass(variant)}`],
    fullPage && styles['Background--fullPage'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} ref={ref} className={classes} style={{ '--pattern-color': `var(--fr-theme-${shade})`, ...style }}>
      {variant === '3d-grid' && <FloorGrid />}
      {children}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Background);
