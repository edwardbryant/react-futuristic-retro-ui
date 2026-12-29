import { forwardRef } from 'react';

/**
 * The shared base for every icon. Icons match the size and color of the text around them.
 * Also accepts all native `<svg>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children The icon's shapes, drawn on a 24 by 24 grid
 * @param {string} [props.aria-label] Describes the icon to screen readers, which otherwise skip it
 */
const Icon = ({ children, 'aria-label': label, ...rest }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    {...rest}
    ref={ref}
  >
    {children}
  </svg>
);

export default /* @__PURE__ */ forwardRef(Icon);
