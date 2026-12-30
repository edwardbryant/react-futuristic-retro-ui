import { useEffect, useState } from 'react';
import { DocsContainer, Unstyled } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import GetInvolved from '../src/demos/GetInvolved';

/*
 * Storybook calculates other colors from its background, so it needs the color itself. A CSS
 * variable breaks the page when someone opens an example's code.
 */
const getBlack = (themeName) => (
  getComputedStyle(document.documentElement).getPropertyValue(`--fr-${themeName}-black`).trim()
);

/* Goes around every Docs page, to match the selected theme and add a section at the bottom */
const DocsPage = ({ children, context, theme, ...rest }) => {
  const [themeName, setThemeName] = useState(() => context.store.userGlobals.get().theme);

  useEffect(() => {
    // Reads this page's own setting, as examples in frames send events with their default theme
    const update = () => setThemeName(context.store.userGlobals.get().theme);
    const channel = addons.getChannel();
    update();
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, [context]);

  // Stories set this themselves, but not on this page if they're all in frames, like CrtScreen's
  useEffect(() => {
    document.documentElement.dataset.frTheme = themeName;
  }, [themeName]);

  const black = getBlack(themeName) || theme.appContentBg;

  return (
    <DocsContainer context={context} theme={{ ...theme, appContentBg: black, barBg: black }} {...rest}>
      {children}
      <Unstyled>
        <footer style={{ marginTop: 64 }}>
          <GetInvolved />
        </footer>
      </Unstyled>
    </DocsContainer>
  );
};

export default DocsPage;
