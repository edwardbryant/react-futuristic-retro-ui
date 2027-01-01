/*
 * Stories are inside a frame, so links to other pages in Storybook have to open in the whole window.
 * That reloads the toolbar, so the link passes on what's selected in its Theme and Sound menus.
 */
export const getPageProps = (page, { theme, sound }) => ({
  href: `./?path=${page}&globals=theme:${theme};sound:${sound}`,
  target: '_top',
});
