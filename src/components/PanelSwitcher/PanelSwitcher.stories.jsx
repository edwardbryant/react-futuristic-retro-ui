import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import { Button } from '../Button';
import { Meter } from '../Meter';
import { Panel } from '../Panel';
import { Planet } from '../Planet';
import { SpecList } from '../SpecList';
import { TextInput } from '../TextInput';
import PanelSwitcher from './PanelSwitcher';

const meta = {
  title: 'Components/PanelSwitcher',
  component: PanelSwitcher,
  args: {
    title: 'Systems',
  },
  argTypes: {
    children: {
      description: "The `Panel`s. Each one's `title` is its name in the sidebar",
      control: false,
    },
    selected: {
      description: 'The `id` of the panel to show, if your app keeps track of it. Update it in `onChange`',
      control: false,
    },
    defaultSelected: {
      description: 'The `id` of the panel to start with, if this keeps track of it. The first one by default',
      control: false,
    },
    title: {
      description: 'Shown at the top of the sidebar',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names the sidebar for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    sidebarWidth: {
      description: 'Width of the sidebar, in pixels or as a CSS length. 200 pixels by default',
      control: 'number',
    },
    blur: {
      description: 'Adds a soft glow to the sidebar. Each panel has its own `blur`',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the outermost element, for targeting it in tests, styles or scripts',
      control: 'text',
    },
    // Logs choices in the Actions panel. As an arg, it would show up in the Docs code examples.
    onChange: {
      description: 'Runs when another panel is chosen, with the `id` you gave it',
      action: 'change',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 960 }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <PanelSwitcher {...args}>
      <Panel id="life-support" title="Life support" footer="Last checked 2 minutes ago">
        <Meter title="Oxygen" value={82} unit="%" titleWidth={130} />
        <Meter title="Humidity" value={45} unit="%" titleWidth={130} />
      </Panel>
      <Panel id="navigation" title="Navigation" background="stars">
        <Planet accessibleLabel="Kepler-442b" />
      </Panel>
      <Panel id="engine" title="Engine room" variant="accent">
        <SpecList items={[{ label: 'Output', value: '94%' }, { label: 'Coolant', value: 'Nominal' }]} />
      </Panel>
      <Panel id="log" title="Captain's log" variant="bracket">
        <TextInput title="New entry" />
      </Panel>
    </PanelSwitcher>
  ),
};

export default meta;

export const Default = {};

/** Give the panels an `id` to choose which one it starts with. */
export const StartsOnAnother = {
  args: {
    defaultSelected: 'engine',
  },
};

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Systems',
  },
};

export const WideSidebar = {
  args: {
    sidebarWidth: 300,
  },
};

/** With no room for both side by side, the sidebar goes above the panel and fills the width. */
export const NarrowScreen = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export const WithoutBlur = {
  args: {
    blur: false,
  },
};

const ControlledDemo = (args) => {
  const [selected, setSelected] = useState('status');

  return (
    <PanelSwitcher {...args} selected={selected} onChange={setSelected}>
      <Panel id="status" title="Status">
        <p>One crew member needs attention.</p>
        <Button onClick={() => setSelected('medical')}>Go to medical</Button>
      </Panel>
      <Panel id="medical" title="Medical">
        <p>Kane is stable.</p>
      </Panel>
    </PanelSwitcher>
  );
};

/** Keep track of the panel yourself to change it from elsewhere, such as a button. */
export const Controlled = {
  args: {
    title: 'Crew',
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, Panel, PanelSwitcher } from 'react-futuristic-retro-ui';

const Crew = () => {
  const [selected, setSelected] = useState('status');

  return (
    <PanelSwitcher title="Crew" selected={selected} onChange={setSelected}>
      <Panel id="status" title="Status">
        <p>One crew member needs attention.</p>
        <Button onClick={() => setSelected('medical')}>Go to medical</Button>
      </Panel>
      <Panel id="medical" title="Medical">
        <p>Kane is stable.</p>
      </Panel>
    </PanelSwitcher>
  );
};`,
      },
    },
  },
  render: (args) => <ControlledDemo {...args} />,
};

/**
 * Inside a `SoundProvider`, the sidebar sounds like a `Button`. See
 * [SoundProvider](?path=/docs/sounds-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { Panel, PanelSwitcher } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <PanelSwitcher title="Systems">
    <Panel title="Life support">…</Panel>
    <Panel title="Navigation">…</Panel>
  </PanelSwitcher>
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
};

/* Only a test, so it isn't shown in Storybook */
export const Switching = {
  tags: ['!dev', '!autodocs'],
  args: {
    onChange: fn(),
  },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('tablist', { name: 'Systems' })).toBeVisible();
    await expect(canvas.getAllByRole('tab')).toHaveLength(4);
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent('Life support');
    await expect(canvas.getAllByRole('tabpanel')).toHaveLength(1);

    await userEvent.click(canvas.getByRole('tab', { name: "Captain's log" }));
    await expect(canvas.getByRole('tabpanel', { name: "Captain's log" })).toBeVisible();
    await expect(canvas.queryByRole('tabpanel', { name: 'Life support' })).not.toBeInTheDocument();
    await expect(args.onChange).toHaveBeenLastCalledWith('log');
    await userEvent.type(canvas.getByRole('textbox'), 'Day 12');

    // Choosing the same one again isn't a change
    await userEvent.click(canvas.getByRole('tab', { name: "Captain's log" }));
    await expect(args.onChange).toHaveBeenCalledOnce();

    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('tab', { name: 'Life support' })).toHaveFocus();
    await expect(args.onChange).toHaveBeenLastCalledWith('life-support');
    await userEvent.keyboard('{ArrowUp}{Home}{ArrowDown}');
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent('Navigation');
    // It was sized while hidden, so this checks that it has something to show
    await expect(canvas.getByRole('img', { name: 'Kepler-442b' }).getBoundingClientRect().width).toBeGreaterThan(100);

    // Nothing typed is lost
    await userEvent.keyboard('{End}');
    await expect(canvas.getByRole('textbox')).toHaveValue('Day 12');

    // Tab goes from the sidebar straight to the panel
    await userEvent.tab();
    await expect(canvas.getByRole('tabpanel')).toHaveFocus();
  },
};

const RemovingDemo = () => {
  const [hasEngine, setHasEngine] = useState(true);

  return (
    <>
      <PanelSwitcher accessibleLabel="Systems" defaultSelected="engine">
        <Panel title="Life support">Oxygen at 98%.</Panel>
        {hasEngine && <Panel id="engine" title="Engine room">Output at 94%.</Panel>}
        <Panel aria-label="Cargo">Ore.</Panel>
        <Panel>Nothing to see here.</Panel>
      </PanelSwitcher>
      <button type="button" onClick={() => setHasEngine(false)}>Remove</button>
    </>
  );
};

/* Only a test, so it isn't shown in Storybook */
export const Removing = {
  tags: ['!dev', '!autodocs'],
  render: () => <RemovingDemo />,
  play: async ({ canvas }) => {
    const getNames = () => canvas.getAllByRole('tab').map((tab) => tab.textContent);
    await expect(getNames()).toEqual(['Life support', 'Engine room', 'Cargo', 'Panel 4']);
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent('Engine room');
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }));
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent('Life support');
    // Works for panels with no id too
    await userEvent.click(canvas.getByRole('tab', { name: 'Cargo' }));
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Ore.');
  },
};
