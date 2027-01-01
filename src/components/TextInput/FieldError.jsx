import { useEffect, useState } from 'react';
import { WarningIcon } from '../../icons';
import { PulsatingText } from '../PulsatingText';
import styles from './TextInput.module.css';

/* How long the error takes to slide away, in milliseconds. Must match .TextInput__errorSlide. */
const SLIDE_MS = 200;

/* The striped row under a TextInput or SingleSelect, which slides in and out */
const FieldError = ({ id, error, blur }) => {
  // Keeps the last error after it's cleared, to show while it slides away
  const [lastError, setLastError] = useState(null);
  if (error && lastError !== error) setLastError(error);
  const isClosing = !error && lastError !== null;
  const shownError = error || lastError;

  // A timer rather than the transition's end event, which doesn't come if there's no transition
  useEffect(() => {
    if (!isClosing) return undefined;
    const timer = setTimeout(() => setLastError(null), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [isClosing]);

  if (!shownError) return null;

  return (
    <span
      className={`${styles.TextInput__errorSlide} ${isClosing ? styles['TextInput__errorSlide--closing'] : ''}`.trim()}
      aria-hidden={isClosing || undefined}
    >
      {shownError === true ? (
        <span className={`${styles.TextInput__error} ${styles['TextInput__error--empty']}`} />
      ) : (
        <span id={id} className={styles.TextInput__error} role={isClosing ? undefined : 'alert'}>
          <PulsatingText blur={blur} className={styles.TextInput__errorMessage}>
            <WarningIcon className={styles.TextInput__errorIcon} />
            <span className={styles.TextInput__errorText}>{shownError}</span>
          </PulsatingText>
        </span>
      )}
    </span>
  );
};

export default FieldError;
