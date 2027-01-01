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

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Shows one \`Panel\` at a time, with a sidebar or a row of tabs that lists them all. Put the
\`Panel\`s directly inside it, and each one's \`title\` becomes its name in the list.

~~~jsx
import { Panel, PanelSwitcher } from 'react-futuristic-retro-ui';

<PanelSwitcher title="Systems" defaultSelected="navigation">
  <Panel id="life-support" title="Life support">…</Panel>
  <Panel id="navigation" title="Navigation">…</Panel>
</PanelSwitcher>
~~~

- \`variant="tabs"\` lists them in a single row above the panel instead, with a line from the chosen tab to
  the panel. The row scrolls if it's too long. To stop the pulse along the line, set \`pulse={false}\`.
- It starts with the first panel. To choose another, give the panels an \`id\` and set \`defaultSelected\`.
- To change the panel from elsewhere, such as a button, keep track of it yourself with \`selected\` and
  \`onChange\`, which gets the chosen panel's \`id\`.
- \`sidebarWidth\` is \`200\` pixels unless you change it. In a narrow space, the sidebar goes above the panel.

Hidden panels stay loaded, so nothing typed in them is lost. The up and down arrow keys, or left
and right for tabs, move between panels, and so do Home and End.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/PanelSwitcher',
  component: PanelSwitcher,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    title: 'Systems',
  },
  argTypes: {
    children: {
      description: "The `Panel`s. Each one's `title` is its name in the list",
      control: false,
    },
    variant: {
      description: "Where the list is: 'sidebar' is on the left, and 'tabs' is a single row above the panel, with a line from the chosen one",
      control: 'inline-radio',
      options: ['sidebar', 'tabs'],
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
      description: 'Shown above the list',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names the list for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    sidebarWidth: {
      description: 'Width of the sidebar, in pixels or as a CSS length. 200 pixels by default. Does nothing for tabs',
      control: 'number',
    },
    pulse: {
      description: 'Runs a bright pulse along the line from the chosen tab every 2 seconds. Only for tabs',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the sidebar or tabs. Each panel has its own `blur`',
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

/** The same panels, with a single row of tabs above them. */
export const Tabs = {
  args: {
    variant: 'tabs',
    title: undefined,
    accessibleLabel: 'Systems',
  },
};

export const TabsWithTitle = {
  args: {
    variant: 'tabs',
  },
};

export const TabsWithoutPulse = {
  args: {
    variant: 'tabs',
    pulse: false,
  },
};

/** The tabs stay in a single row, which scrolls sideways if they don't all fit. */
export const ManyTabs = {
  args: {
    variant: 'tabs',
    title: 'Decks',
    defaultSelected: 'deck-9',
  },
  render: (args) => (
    <PanelSwitcher {...args}>
      {Array.from({ length: 16 }, (_, index) => (
        <Panel key={index} id={`deck-${index + 1}`} title={`Deck ${index + 1}`}>All seals are closed.</Panel>
      ))}
    </PanelSwitcher>
  ),
};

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
 * Inside a `SoundProvider`, the list sounds like a `Button`. See
 * [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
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

/* Only a test, so it isn't shown in Storybook */
export const SwitchingTabs = {
  tags: ['!dev', '!autodocs'],
  args: ManyTabs.args,
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
  render: ManyTabs.render,
  play: async ({ canvas }) => {
    const list = canvas.getByRole('tablist', { name: 'Decks' });
    await expect(list).toHaveAttribute('aria-orientation', 'horizontal');
    const expectInView = async (name) => {
      const tab = canvas.getByRole('tab', { name, selected: true }).getBoundingClientRect();
      const row = list.getBoundingClientRect();
      await expect(tab.left).toBeGreaterThanOrEqual(row.left);
      await expect(tab.right).toBeLessThanOrEqual(row.right);
    };
    await expectInView('Deck 9');
    const tops = canvas.getAllByRole('tab').map((tab) => tab.offsetTop);
    await expect(new Set(tops).size).toBe(1);

    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expectInView('Deck 10');
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await expectInView('Deck 8');
    // Up and down still scroll the page
    await userEvent.keyboard('{ArrowDown}');
    await expectInView('Deck 8');
    await userEvent.keyboard('{End}{ArrowRight}');
    await expectInView('Deck 1');
    await expect(canvas.getByRole('tabpanel', { name: 'Deck 1' })).toBeVisible();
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
