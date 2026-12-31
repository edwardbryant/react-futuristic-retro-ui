import { forwardRef } from 'react';
import styles from './Content.module.css';

/**
 * Styles the plain HTML inside it, such as headings, paragraphs, links and lists, to match the library.
 * Works with HTML from Markdown or a CMS too. Components inside it keep their own look.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The text and other elements to style
 * @param {'display' | 'readable'} [props.font] Font of the text. 'readable' is a plain font that's easier to read at length. Headings always use the display font
 * @param {boolean} [props.blur] Adds a soft glow to the headings
 * @param {string} [props.id] Id of the content, for targeting it in tests, styles or scripts
 */
const Content = ({
  font = 'display',
  blur = true,
  className,
  ...rest
}, ref) => {
  const classes = [
    styles.Content,
    font === 'readable' && styles['Content--readable'],
    blur && styles['Content--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div {...rest} ref={ref} className={classes} />;
};

export default /* @__PURE__ */ forwardRef(Content);
