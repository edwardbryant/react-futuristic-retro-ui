import { forwardRef, useId } from 'react';
import styles from './Divider.module.css';

/**
 * A line that separates sections of content, with an optional label in the middle.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {'solid' | 'dashed' | 'accent'} [props.variant] Visual style of the line
 * @param {'horizontal' | 'vertical'} [props.orientation] 'vertical' fills the height of a flex or grid row
 * @param {boolean} [props.blur] Adds a soft glow to the line and label
 * @param {import('react').ReactNode} [props.children] Optional label, shown in the middle of the line
 * @param {string} [props.id] Id of the divider, for targeting it in tests, styles or scripts
 */
const Divider = ({
  variant = 'solid',
  orientation = 'horizontal',
  blur = true,
  className,
  children,
  ...rest
}, ref) => {
  const labelId = useId();
  const hasLabel = children !== undefined && children !== null && children !== false && children !== '';

  const classes = [
    styles.Divider,
    styles[`Divider--${variant}`],
    styles[`Divider--${orientation}`],
    blur && styles['Divider--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Screen readers ignore the contents of a separator, so the label also has to be its name
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      aria-labelledby={hasLabel ? labelId : undefined}
      {...rest}
      ref={ref}
      className={classes}
    >
      {hasLabel && <span id={labelId} className={styles.Divider__label}>{children}</span>}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Divider);
