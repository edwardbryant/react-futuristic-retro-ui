import { forwardRef, useId } from 'react';
import styles from './List.module.css';

/**
 * A list of items with square bullets, like the ones in ProgressModules, and an optional heading.
 * Also accepts all native `<section>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode[]} props.items The items, in order
 * @param {import('react').ReactNode} [props.title] Heading shown above the list, which also names it for screen readers
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {boolean} [props.bullets] Shows a square before each item
 * @param {boolean} [props.blur] Adds a soft glow to the title and bullets
 * @param {string} [props.id] Id of the list, for targeting it in tests, styles or scripts
 */
const List = ({
  items,
  title,
  headingLevel = 3,
  bullets = true,
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;

  const classes = [
    styles.List,
    bullets && styles['List--bullets'],
    blur && styles['List--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section aria-labelledby={title ? titleId : undefined} {...rest} ref={ref} className={classes}>
      {title && <Heading id={titleId} className={styles.List__title}>{title}</Heading>}
      {/* Safari doesn't treat a list without its own bullets as a list, unless it has the role */}
      <ul role="list" className={styles.List__items}>
        {items.map((item, index) => (
          <li key={index} className={styles.List__item}>{item}</li>
        ))}
      </ul>
    </section>
  );
};

export default /* @__PURE__ */ forwardRef(List);
