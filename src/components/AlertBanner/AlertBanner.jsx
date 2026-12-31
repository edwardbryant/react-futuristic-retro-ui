import { forwardRef } from 'react';
import { CheckIcon, CloseIcon, InfoIcon, WarningIcon } from '../../icons';
import IconButton from '../IconButton/IconButton';
import PulsatingText from '../PulsatingText/PulsatingText';
import styles from './AlertBanner.module.css';

/* An alert interrupts screen readers, and a status waits until they finish what they're reading */
const TYPES = {
  success: { Icon: CheckIcon, role: 'status' },
  info: { Icon: InfoIcon, role: 'status' },
  warning: { Icon: WarningIcon, role: 'alert' },
  urgent: { role: 'alert' },
};

/**
 * A full-width row with an icon, a title and a message, for telling people that something happened.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {'success' | 'info' | 'warning' | 'urgent'} [props.type] How important it is, which sets the icon and style. 'urgent' has exclamation marks instead of an icon. Screen readers announce 'warning' and 'urgent' right away
 * @param {import('react').ReactNode} [props.title] Short summary, shown before the message. It pulses between exclamation marks when the type is 'urgent'
 * @param {import('react').ReactNode} [props.children] The message. It pulses with the title when the type is 'urgent'
 * @param {() => void} [props.onClose] Called when the close button is clicked. Without it, there's no button. The banner doesn't hide itself
 * @param {boolean} [props.blur] Adds a soft glow to the border, icon and title
 * @param {boolean} [props.sound] Plays the close button's sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the banner, for targeting it in tests, styles or scripts
 */
const AlertBanner = ({
  type = 'info',
  title,
  children,
  onClose,
  blur = true,
  sound = true,
  className,
  ...rest
}, ref) => {
  const { Icon, role } = TYPES[type];

  const classes = [
    styles.AlertBanner,
    styles[`AlertBanner--${type}`],
    blur && styles['AlertBanner--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div role={role} {...rest} ref={ref} className={classes}>
      <div className={styles.AlertBanner__content}>
        <div className={styles.AlertBanner__heading}>
          {Icon && <Icon className={styles.AlertBanner__icon} width={24} height={24} />}
          {type === 'urgent' ? (
            <strong className={styles.AlertBanner__title}>
              {/* The marks are hidden from screen readers, and don't wrap away from the title */}
              <PulsatingText blur={blur}>
                <span aria-hidden="true">!!!</span>
                {title && <>&nbsp;{title}&nbsp;<span aria-hidden="true">!!!</span></>}
              </PulsatingText>
            </strong>
          ) : (
            title && <strong className={styles.AlertBanner__title}>{title}</strong>
          )}
        </div>
        {children && (
          <div className={styles.AlertBanner__message}>
            {type === 'urgent' ? <PulsatingText blur={blur}>{children}</PulsatingText> : children}
          </div>
        )}
      </div>
      {onClose && (
        <IconButton
          className={styles.AlertBanner__close}
          variant="bracket"
          accessibleLabel="Close"
          blur={blur}
          sound={sound}
          onClick={() => onClose()}
        >
          <CloseIcon />
        </IconButton>
      )}
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(AlertBanner);
