import { forwardRef, useId } from 'react';
import styles from './SpecList.module.css';

/**
 * A list of labels and their values, such as a ship's specifications, with an optional heading.
 * Also accepts all native `<section>` attributes.
 *
 * @param {object} props
 * @param {{ label: import('react').ReactNode, value: import('react').ReactNode }[]} props.items The rows, in order
 * @param {import('react').ReactNode} [props.title] Heading shown above the list, which also names it for screen readers
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {boolean} [props.dots] Connects each label to its value with a row of dots
 * @param {boolean} [props.blur] Adds a soft glow to the title and values
 * @param {string} [props.id] Id of the list, for targeting it in tests, styles or scripts
 */
const SpecList = ({
  items,
  title,
  headingLevel = 3,
  dots = true,
  blur = true,
  className,
  ...rest
}, ref) => {
  const titleId = useId();
  const Heading = `h${headingLevel}`;

  const classes = [
    styles.SpecList,
    dots && styles['SpecList--dots'],
    blur && styles['SpecList--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section aria-labelledby={title ? titleId : undefined} {...rest} ref={ref} className={classes}>
      {title && <Heading id={titleId} className={styles.SpecList__title}>{title}</Heading>}
      <dl className={styles.SpecList__items}>
        {items.map(({ label, value }, index) => (
          <div key={index} className={styles.SpecList__item}>
            <dt className={styles.SpecList__label}>{label}</dt>
            <dd className={styles.SpecList__value}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default /* @__PURE__ */ forwardRef(SpecList);
