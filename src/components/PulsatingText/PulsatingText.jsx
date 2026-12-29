import { forwardRef } from 'react';
import styles from './PulsatingText.module.css';

/**
 * Makes text slowly pulse between its normal color and the theme's brightest. For highly important
 * text, such as the heading of an alert or an error in a log. Goes inside a line of text or a heading.
 * The text needs a dark background, so in a Panel's title, use the 'accent' or 'bracket' variant.
 * Also accepts all native `<span>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children The text
 * @param {boolean} [props.blur] Adds a soft glow that pulses with the text
 * @param {string} [props.id] Id of the text, for targeting it in tests, styles or scripts
 */
const PulsatingText = ({ children, blur = true, className, ...rest }, ref) => {
  const classes = [styles.PulsatingText, blur && styles['PulsatingText--blur'], className]
    .filter(Boolean)
    .join(' ');

  return <span {...rest} ref={ref} className={classes}>{children}</span>;
};

export default /* @__PURE__ */ forwardRef(PulsatingText);
