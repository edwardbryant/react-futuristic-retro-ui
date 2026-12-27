import styles from './ImageBox.module.css';

/**
 * An image in a border that follows the theme, shown in grayscale with old monitor effects by default.
 * The image is cropped to fill the box.
 * `className`, `style` and `id` go on the box, and all other native `<img>` attributes on the image.
 *
 * @param {object} props
 * @param {string} props.src URL of the image
 * @param {string} props.alt Describes the image to screen readers. Use an empty string if it's only decorative
 * @param {number | string} [props.width] Width of the box including its border, in pixels or as a CSS length. 120 pixels by default
 * @param {number | string} [props.height] Height of the box including its border, in pixels or as a CSS length. 150 pixels by default
 * @param {boolean} [props.grayscale] Shows the image in grayscale. Set to false to keep its own colors
 * @param {boolean} [props.scanlines] Adds fine dark lines across the image
 * @param {boolean} [props.flicker] Adds a brightness flicker to the image
 * @param {boolean} [props.sweep] Adds a faint band of light that rolls down the image. Gray when `grayscale` is on, or the theme color when it's off
 * @param {string} [props.id] Id of the box, for targeting it in tests, styles or scripts
 */
const ImageBox = ({
  src,
  alt,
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
}) => {
  const classes = [styles.ImageBox, grayscale && styles['ImageBox--grayscale'], className]
    .filter(Boolean)
    .join(' ');

  // The default size is in the CSS, so a className can change it too
  return (
    <div id={id} className={classes} style={{ width, height, ...style }}>
      <img {...rest} src={src} alt={alt} className={styles.ImageBox__image} />
      {/* Drawn over the image, and don't block clicks */}
      {sweep && <div className={`${styles.ImageBox__effect} ${styles['ImageBox__effect--sweep']}`} />}
      {scanlines && <div className={`${styles.ImageBox__effect} ${styles['ImageBox__effect--scanlines']}`} />}
      {flicker && <div className={`${styles.ImageBox__effect} ${styles['ImageBox__effect--flicker']}`} />}
    </div>
  );
};

export default ImageBox;
