import styles from './Card.module.css';

/**
 * Accepts all native `<div>` attributes, plus:
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.title] Optional heading shown at the top of the card
 */
const Card = ({
  title,
  className,
  children,
  ...rest
}) => {
  const classes = [styles.card, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.body}>{children}</div>
    </div>
  );
};

export default Card;
