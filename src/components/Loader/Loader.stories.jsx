import { expect } from 'storybook/test';
import { Panel } from '../Panel';
import Loader from './Loader';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Shows that a page or panel is loading, when there's no way to know how long it will take. If there is, use
\`ProgressBasic\`, \`ProgressModules\` or \`ProgressTravel\` instead. For a button, use its \`loading\` prop.

~~~jsx
import { Loader } from 'react-futuristic-retro-ui';

{isLoading ? <Loader title="Loading" /> : <CrewList />}
~~~

- \`variant\` is \`scanner\`, \`memory\` or \`hazard\`.
- \`title\` is optional text to show with it. Leave it out for only the animation.
- \`size\` is \`medium\`, for a panel, or \`large\`, for a whole page.

Screen readers say "Loading" if there's no \`title\`. To have them say something else, set \`accessibleLabel\`.

It's centered from side to side. To center it from top to bottom too, put it in a box with a height, and
\`display: grid\` and \`align-items: center\`. It stays still for people who prefer reduced motion.
`;

const meta = {
  title: 'Components/Loader',
  component: Loader,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { title: 'Loading' },
  argTypes: {
    variant: {
      description: 'A row of blocks with a light that goes from side to side, a grid of blinking squares, or a bar of moving stripes',
      control: 'select',
      options: ['scanner', 'memory', 'hazard'],
    },
    size: {
      description: 'Size of the loader: `medium` suits a panel, and `large` suits a whole page',
      control: 'select',
      options: ['medium', 'large'],
    },
    title: {
      description: "Text shown with the loader. It's inside the bar for `hazard`, and below the others. None by default",
      control: 'text',
    },
    accessibleLabel: {
      description: "Read by screen readers instead of the `title`. Isn't shown on screen. 'Loading' by default, if there's no `title`",
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow',
      control: 'boolean',
    },
    id: {
      description: 'Id of the loader, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Scanner = {
  args: {
    variant: 'scanner'
  }
};

export const Memory = {
  args: {
    variant: 'memory'
  }
};

export const Hazard = {
  args: {
    variant: 'hazard'
  }
};

/** Without a `title`, screen readers still say "Loading". */
export const WithoutTitle = {
  args: {
    title: undefined
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 40 }}>
      <Loader {...args} variant="scanner" />
      <Loader {...args} variant="memory" />
      <Loader {...args} variant="hazard" />
    </div>
  ),
  play: async ({ canvas }) => {
    const loaders = canvas.getAllByRole('status');
    await expect(loaders).toHaveLength(3);
    for (const loader of loaders) await expect(loader).toHaveTextContent(/^Loading$/);
  },
};

export const Large = {
  args: {
    size: 'large'
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 64 }}>
      <Loader {...args} variant="scanner" />
      <Loader {...args} variant="memory" />
      <Loader {...args} variant="hazard" />
    </div>
  ),
};

export const InPanel = {
  args: {
    title: 'Receiving crew records'
  },
  render: (args) => (
    <Panel title="Crew">
      <div style={{ display: 'grid', alignItems: 'center', height: 200 }}>
        <Loader {...args} />
      </div>
    </Panel>
  ),
};

export const NoBlur = {
  args: {
    variant: 'hazard',
    blur: false
  }
};

/* Only a test, so it isn't shown in Storybook */
export const AccessibleLabel = {
  tags: ['!dev', '!autodocs'],
  args: {
    title: 'Please wait',
    accessibleLabel: 'Loading the crew records'
  },
  play: async ({ canvas }) => {
    // The title is still shown, but screen readers only get the label
    await expect(canvas.getByText('Please wait')).toBeVisible();
    await expect(canvas.getByText('Please wait')).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas.getByText('Loading the crew records')).not.toHaveAttribute('aria-hidden');
  },
};
