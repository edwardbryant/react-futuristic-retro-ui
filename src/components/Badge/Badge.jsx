import styles from './Badge.module.css';

/**
 * Accepts all native `<span>` attributes, plus:
 *
 * @param {object} props
 * @param {'info' | 'success' | 'warning'} [props.tone] Colour scheme of the badge
 */
const Badge = ({ tone = 'info', className, ...rest }) => {
  const classes = [styles.badge, styles[tone], className]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={classes}
      {...rest}
    />
  );
};

export default Badge;
