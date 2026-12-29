/*
 * Attributes for a link that looks like a button. Links can't be disabled, so one that's turned off
 * has no address, which stops it being opened in any way, including in a new tab. While loading, it
 * can still be focused, so keyboard users don't lose their place.
 */
export const getLinkProps = ({ href, disabled, loading }) => {
  if (disabled) return { role: 'link', 'aria-disabled': true };
  if (loading) return { role: 'link', tabIndex: 0 };
  return { href };
};
