import { userEvent, within } from 'storybook/test';
import { Panel } from '../Panel';
import Tooltip from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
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
