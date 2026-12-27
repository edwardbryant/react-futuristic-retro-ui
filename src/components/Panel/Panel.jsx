import { useId } from 'react';
import styles from './Panel.module.css';

/**
 * A bordered container for related content, with an optional title, header controls and footer.
 * Also accepts all native `<section>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The panel's content
 * @param {import('react').ReactNode} [props.title] Heading shown at the top, which also names the panel for screen readers
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {import('react').ReactNode} [props.actions] Controls shown at the end of the header, such as an IconButton
 * @param {import('react').ReactNode} [props.footer] Shown at the bottom of the panel. Text is small and muted, and components keep their own style
 * @param {'default' | 'accent' | 'bracket'} [props.variant] Visual style of the panel
 * @param {boolean} [props.blur] Adds a soft glow to the border and title
 * @param {string} [props.id] Id of the panel, for targeting it in tests, styles or scripts
 */
const Panel = ({
  children,
  title,
  headingLevel = 2,
  actions,
  footer,
  variant = 'default',
  blur = true,
  className,
  ...rest
}) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;

  const classes = [styles.Panel, styles[`Panel--${variant}`], blur && styles['Panel--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <section aria-labelledby={title ? titleId : undefined} {...rest} className={classes}>
      {(title || actions) && (
        <div className={styles.Panel__header}>
          {title && <Heading id={titleId} className={styles.Panel__title}>{title}</Heading>}
          {actions && <div className={styles.Panel__actions}>{actions}</div>}
        </div>
      )}
      <div className={styles.Panel__body}>{children}</div>
      {footer && <div className={styles.Panel__footer}>{footer}</div>}
    </section>
  );
};

export default Panel;
