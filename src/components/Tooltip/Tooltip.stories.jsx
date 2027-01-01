import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { Panel } from '../Panel';
import Tooltip from './Tooltip';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
An info icon that explains something in a box, joined to it by a line. Put it next to the text it explains:

~~~jsx
import { Tooltip } from 'react-futuristic-retro-ui';

<p>
  Oxygen: 82%{' '}
  <Tooltip accessibleLabel="About oxygen">The share of breathable air left in the tanks.</Tooltip>
</p>
~~~

- Clicking or tapping the icon opens and closes it, so it works the same on phones. It also closes with
  Escape, or when people click or tab elsewhere.
- \`placement\` is the corner of the icon that the box opens at: \`top-left\`, \`top-right\`,
  \`bottom-left\` or \`bottom-right\`. If there's no room there, it uses another corner.
- The box can go past the edges of a \`Panel\` or \`CrtScreen\`.
- A bright pulse runs along the line while the box is open. Set \`pulse\` to \`false\` to turn it off. It's
  always off for people who prefer reduced motion.
- \`accessibleLabel\` names the icon for screen readers, which then read the text in the box.

Also accepts all native \`<span>\` attributes.
`;

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    children: 'The share of breathable air left in the tanks. Refill below 25%.',
    accessibleLabel: 'About oxygen',
  },
  argTypes: {
    children: {
      description: 'The text in the box',
      control: 'text',
    },
    accessibleLabel: {
      description: 'Names the icon for screen readers, which then read the text in the box',
      control: 'text',
    },
    placement: {
      description: "Corner of the icon to show the box at, if there's room",
      control: 'select',
      options: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
    },
    pulse: {
      description: 'Runs a bright pulse along the line every 2 seconds, while the box is open',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the icon and box',
      control: 'boolean',
    },
    id: {
      description: 'Id of the outermost element, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  // Leaves room for the box
  decorators: [
    (Story) => (
      <div style={{ display: 'grid', placeItems: 'center', minHeight: 220 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

/* Opens the box when the story is viewed on its own. On this page, click the icon. */
const openBox = async ({ canvasElement }) => {
  await userEvent.click(within(canvasElement).getAllByRole('button')[0]);
};

export const Default = {
  play: openBox,
};

export const TopLeft = {
  args: {
    placement: 'top-left'
  },
  play: openBox,
};

export const BottomLeft = {
  args: {
    placement: 'bottom-left'
  },
  play: openBox,
};

export const BottomRight = {
  args: {
    placement: 'bottom-right'
  },
  play: openBox,
};

export const NoPulse = {
  args: {
    pulse: false
  },
  play: openBox,
};

export const NoBlur = {
  args: {
    blur: false
  },
  play: openBox,
};

/* The icon scales with the text around it, and works in a Panel's title too */
export const WithText = {
  render: (args) => (
    <Panel
      title={<>Life support <Tooltip accessibleLabel="About life support">Checked every 2 minutes.</Tooltip></>}
      variant="accent"
    >
      <p>Oxygen: 82% <Tooltip {...args} /></p>
    </Panel>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Closing = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <div>
      <Tooltip {...args}><a href="#oxygen">Read more</a></Tooltip>
      <button type="button">Next</button>
    </div>
  ),
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('button', { name: 'About oxygen' });
    const box = canvas.getByText('Read more').parentElement;
    const open = async () => {
      await userEvent.click(icon);
      await expect(icon).toHaveAttribute('aria-expanded', 'true');
      await expect(box).toBeVisible();
    };
    const expectClosed = async () => {
      await waitFor(() => expect(icon).toHaveAttribute('aria-expanded', 'false'));
      await expect(box).not.toBeVisible();
    };
    await expectClosed();

    await open();
    await userEvent.click(icon);
    await expectClosed();

    // Clicking inside doesn't close it. Escape does, and the focus goes back to the icon.
    await open();
    canvas.getByRole('link').focus();
    await fireEvent.pointerDown(box);
    await expect(box).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await expect(icon).toHaveFocus();

    await open();
    await userEvent.click(document.body);
    await expectClosed();

    await open();
    canvas.getByRole('button', { name: 'Next' }).focus();
    await expectClosed();
  },
};

/* Only a test, so it isn't shown in Storybook */
export const NoRoom = {
  tags: ['!dev', '!autodocs'],
  args: {
    placement: 'top-left'
  },
  render: (args) => (
    <div style={{ position: 'fixed', top: 0, left: 0 }}>
      <Tooltip {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button'));
    const box = canvas.getByText(args.children);
    await expect(box).toHaveAttribute('data-corner', 'bottom-right');
    const { left, top, right, bottom } = box.getBoundingClientRect();
    await expect(Math.min(left, top)).toBeGreaterThanOrEqual(0);
    await expect(right).toBeLessThanOrEqual(window.innerWidth);
    await expect(bottom).toBeLessThanOrEqual(window.innerHeight);
  },
};
