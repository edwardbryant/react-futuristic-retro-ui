import { forwardRef } from 'react';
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
 * @param {boolean} [props.scroll] Scrolls the content when it's too tall. Turn off for a layout that fills the screen and scrolls its own parts
 * @param {boolean} [props.padded] Adds space between the content and the screen's edge
 * @param {import('react').ReactNode} [props.frameContent] Shown on top of the frame, such as a title bar or buttons. Position it with `--fr-crt-frame-width`. Needs `hasFrame`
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
  scroll = true,
  padded = true,
  frameContent,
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
}, ref) => {
  const classes = [
    styles.CrtScreen,
    hasFrame ? styles[`CrtScreen--${frameVariant}`] : styles['CrtScreen--noFrame'],
    outerFrameWidth === 0 && styles['CrtScreen--cornersOnly'],
    blur && styles['CrtScreen--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const contentClasses = [
    styles.CrtScreen__content,
    scroll && styles['CrtScreen__content--scroll'],
    padded && styles['CrtScreen__content--padded'],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={{ '--max-frame-width': `${outerFrameWidth}px`, ...style }} {...rest} ref={ref}>
      {hasFrame && frameVariant === 'metal' && (
        <MetalSurface className={styles.CrtScreen__surface} outerFrameWidth={outerFrameWidth} />
      )}
      {hasFrame && (frameVariant === 'white' || frameVariant === 'black') && (
        <PlasticSurface className={styles.CrtScreen__surface} variant={frameVariant} />
      )}
      {hasFrame && <div className={styles.CrtScreen__recess} />}
      {/* Before the screen, so the keyboard reaches it first */}
      {hasFrame && frameContent && <div className={styles.CrtScreen__frameContent}>{frameContent}</div>}
      <div className={styles.CrtScreen__screen}>
        {/* Focusable when it scrolls, so the keyboard can scroll it in every browser */}
        <div className={contentClasses} tabIndex={scroll ? 0 : undefined}>{children}</div>
        {/* Drawn over the content, and don't block clicks */}
        {sweep && <div className={`${styles.CrtScreen__effect} ${styles['CrtScreen__effect--sweep']}`} />}
        {scanlines && <div className={`${styles.CrtScreen__effect} ${styles['CrtScreen__effect--scanlines']}`} />}
        {glare && <div className={`${styles.CrtScreen__effect} ${styles['CrtScreen__effect--glare']}`} />}
        {vignette && <div className={`${styles.CrtScreen__effect} ${styles['CrtScreen__effect--vignette']}`} />}
        {flicker && <div className={`${styles.CrtScreen__effect} ${styles['CrtScreen__effect--flicker']}`} />}
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(CrtScreen);
