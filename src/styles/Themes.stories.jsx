import { themes } from '../../.storybook/themes';
import { Button } from '../components/Button';
import { Divider } from '../components/Divider';
import { IconButton } from '../components/IconButton';
import { Panel } from '../components/Panel';
import { ProgressBasic } from '../components/ProgressBasic';
import { ProgressModules } from '../components/ProgressModules';
import { SoundOnIcon } from '../icons';

const meta = {
  title: 'Themes/All Themes',
  parameters: {
    controls: { disable: true }
  },
};

export default meta;

/* From darkest to lightest */
const colors = ['black', '600', '500', '400', '300', '200', '100'];

const Swatches = () => (
  <div style={{ display: 'flex', gap: 4 }}>
    {colors.map((color) => (
      <div key={color} style={{ flex: 1, display: 'grid', gap: 4, textAlign: 'center' }}>
        <div
          style={{
            height: 32,
            border: '1px solid var(--fr-theme-500)',
            background: `var(--fr-theme-${color})`,
          }}
        />
        {color}
      </div>
    ))}
  </div>
);

/**
 * The same components in every theme, with each theme's colors from darkest to lightest. The
 * Theme menu in the toolbar doesn't change these cards, but it does change every other story.
 *
 * Set `data-fr-theme` on `<html>` for the whole page, or on any element to theme just that part.
 * Steel is the default.
 */
export const AllThemes = {
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `<!-- The whole page -->
<html data-fr-theme="amber">

<!-- Just one part of it -->
<div data-fr-theme="matrix">...</div>`,
      },
    },
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
        gap: 16,
      }}
    >
      {themes.map(({ value, title }) => (
        <div
          key={value}
          data-fr-theme={value}
          style={{
            padding: 16,
            background: 'var(--fr-theme-black)',
            color: 'var(--fr-theme-300)',
            fontFamily: 'var(--fr-font-display)',
          }}
        >
          <Panel
            title={title}
            variant="accent"
            actions={
              <IconButton accessibleLabel={`${title} sound`}>
                <SoundOnIcon />
              </IconButton>
            }
          >
            <div style={{ display: 'grid', gap: 16 }}>
              <Swatches />
              <ProgressModules title="Modules" value={60} rows={3} />
              <ProgressBasic title="Solid" value={75} />
              <ProgressBasic title="Accent" variant="accent" value={45} />
              <Divider>Controls</Divider>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Button size="small" hotkey="F1">Launch</Button>
                <Button size="small" variant="accent">Engage</Button>
                <Button size="small" variant="bracket">Scan</Button>
                <Button size="small" variant="ghost">Abort</Button>
              </div>
            </div>
          </Panel>
        </div>
      ))}
    </div>
  ),
};
