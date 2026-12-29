import { useEffect } from 'react';
import { DocsContainer, Unstyled } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import GetInvolved from '../src/demos/GetInvolved';

/* Goes around every Docs page, to add a section at the bottom */
const DocsPage = ({ children, context, ...rest }) => {
  // Stories set the theme themselves, but this is for pages without any, such as the changelog
  useEffect(() => {
    // Reads this page's own setting, as examples in frames send events with their default theme
    const setTheme = () => {
      document.documentElement.dataset.frTheme = context.store.userGlobals.get().theme;
    };
    const channel = addons.getChannel();
    setTheme();
    channel.on(GLOBALS_UPDATED, setTheme);
    return () => channel.off(GLOBALS_UPDATED, setTheme);
  }, [context]);

  return (
    <DocsContainer context={context} {...rest}>
      {children}
      <Unstyled>
        <footer style={{ marginTop: 64, background: 'var(--fr-theme-black)' }}>
          <GetInvolved />
        </footer>
      </Unstyled>
    </DocsContainer>
  );
};

export default DocsPage;
