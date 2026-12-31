import { forwardRef } from 'react';
import styles from './Rating.module.css';

/**
 * Stacks `Rating`s so their boxes and scores line up, leaving just enough space for the longest
 * title. Put them directly inside it.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The `Rating`s to stack
 * @param {string} [props.id] Id of the group, for targeting it in tests, styles or scripts
 */
const RatingGroup = ({ children, className, ...rest }, ref) => (
  <div {...rest} ref={ref} className={[styles.RatingGroup, className].filter(Boolean).join(' ')}>
    {children}
  </div>
);

export default /* @__PURE__ */ forwardRef(RatingGroup);
