import MetalSurface from './MetalSurface';
import PlasticSurface from './PlasticSurface';
import styles from './CrtScreen.module.css';

/**
 * Fills the window with a glowing CRT screen, set into a metal or plastic frame.
 * The page's content goes on the screen, which scrolls when the content is too tall.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The page's content, shown on the screen
 * @param {boolean} [props.hasFrame] Adds the outer frame and the dark border inside it. When false, the screen fills the whole window
 * @param {'metal' | 'white' | 'black'} [props.frameVariant] What the frame is made of: scratched metal, yellowed white plastic or textured black plastic
 * @param {number} [props.outerFrameWidth] Width of the outer frame in pixels. It gets narrower on small windows. 0 leaves only the corners
 * @param {boolean} [props.scanlines] Adds fine dark lines across the screen
 * @param {boolean} [props.flicker] Adds a brightness flicker to the whole screen
 * @param {boolean} [props.sweep] Adds a faint band of light that rolls down the screen
 * @param {boolean} [props.vignette] Darkens the screen toward its edges, like a curved tube
 * @param {boolean} [props.glare] Adds a faint reflection on the glass
 * @param {boolean} [props.blur] Adds a soft glow to the screen's text and edge
 * @param {string} [props.id] Id of the outermost element, for targeting it in tests, styles or scripts
 */
const CrtScreen = ({
  children,
  hasFrame = true,
  frameVariant = 'metal',
  outerFrameWidth = 30,
  scanlines = true,
  flicker = true,
  sweep = false,
  vignette = true,
  glare = true,
  blur = true,
  className,
  style,
  ...rest
}) => {
  const classes = [
    styles.CrtScreen,
    hasFrame ? styles[frameVariant] : styles.noFrame,
    outerFrameWidth === 0 && styles.cornersOnly,
    blur && styles.blur,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={{ '--max-frame-width': `${outerFrameWidth}px`, ...style }} {...rest}>
      {hasFrame && frameVariant === 'metal' && (
        <MetalSurface className={styles.surface} outerFrameWidth={outerFrameWidth} />
      )}
      {hasFrame && (frameVariant === 'white' || frameVariant === 'black') && (
        <PlasticSurface className={styles.surface} variant={frameVariant} />
      )}
      {hasFrame && <div className={styles.recess} />}
      <div className={styles.screen}>
        {/* Focusable, so the keyboard can scroll it in every browser */}
        <div className={styles.content} tabIndex={0}>{children}</div>
        {/* Drawn over the content, and don't block clicks */}
        {sweep && <div className={`${styles.effect} ${styles.sweep}`} />}
        {scanlines && <div className={`${styles.effect} ${styles.scanlines}`} />}
        {glare && <div className={`${styles.effect} ${styles.glare}`} />}
        {vignette && <div className={`${styles.effect} ${styles.vignette}`} />}
        {flicker && <div className={`${styles.effect} ${styles.flicker}`} />}
      </div>
    </div>
  );
};

export default CrtScreen;
