import { forwardRef } from 'react';
import styles from './ImageBox.module.css';

/**
 * An image in a border that follows the theme, shown in grayscale with old monitor effects by default.
 * The image is cropped to fill the box.
 * `className`, `style` and `id` go on the box, and all other native `<img>` attributes on the image.
 *
 * @param {object} props
 * @param {string} props.src URL of the image
 * @param {string} props.alt Describes the image to screen readers. Use an empty string if it's only decorative
 * @param {import('react').ReactNode} [props.caption] Text shown under the image, no wider than it
 * @param {number | string} [props.width] Width of the box including its border, in pixels or as a CSS length. 120 pixels by default
 * @param {number | string} [props.height] Height of the box including its border, in pixels or as a CSS length. 150 pixels by default. Doesn't count the caption, unless it's a percentage
 * @param {boolean} [props.grayscale] Shows the image in grayscale. Set to false to keep its own colors
 * @param {boolean} [props.scanlines] Adds fine dark lines across the image
 * @param {boolean} [props.flicker] Adds a brightness flicker to the image
 * @param {boolean} [props.sweep] Adds a faint band of light that rolls down the image. Gray when `grayscale` is on, or the theme color when it's off
 * @param {string} [props.id] Id of the box, for targeting it in tests, styles or scripts
 */
const ImageBox = ({
  src,
  alt,
  caption,
  width,
  height,
  grayscale = true,
  scanlines = true,
  flicker = true,
  sweep = true,
  id,
  className,
  style,
  ...rest
}, ref) => {
  const classes = [
    styles.ImageBox,
    grayscale && styles['ImageBox--grayscale'],
    caption && styles['ImageBox--hasCaption'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <img {...rest} src={src} alt={alt} className={styles.ImageBox__image} />
      {/* Drawn over the image, and don't block clicks */}
      {sweep && <div className={`${styles.ImageBox__effect} ${styles['ImageBox__effect--sweep']}`} />}
      {scanlines && <div className={`${styles.ImageBox__effect} ${styles['ImageBox__effect--scanlines']}`} />}
      {flicker && <div className={`${styles.ImageBox__effect} ${styles['ImageBox__effect--flicker']}`} />}
    </>
  );

  // The default size is in the CSS, so a className can change it too
  if (!caption) {
    return <div ref={ref} id={id} className={classes} style={{ width, height, ...style }}>{content}</div>;
  }

  // A percentage is of the space around the figure, so the figure needs it rather than the frame
  const isPercentage = typeof height === 'string' && height.endsWith('%');

  return (
    <figure ref={ref} id={id} className={classes} style={{ width, height: isPercentage ? height : undefined, ...style }}>
      <div className={styles.ImageBox__frame} style={{ height: isPercentage ? undefined : height }}>
        {content}
      </div>
      <figcaption className={styles.ImageBox__caption}>{caption}</figcaption>
    </figure>
  );
};

export default /* @__PURE__ */ forwardRef(ImageBox);
