import { useEffect, useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import Panel from '../Panel/Panel';
import SpecList from './SpecList';

const meta = {
  title: 'Components/SpecList',
  component: SpecList,
  args: {
    title: 'Vessel',
    items: [
      { label: 'Designation', value: 'Mammoth' },
      { label: 'Type', value: 'Commodore-class star freighter' },
      { label: 'Status', value: 'In transit' },
    ],
  },
  argTypes: {
    items: {
      description: 'The rows, in order. Each has a `label` and a `value`',
      control: 'object',
    },
    title: {
      description: 'Heading shown above the list, which also names it for screen readers',
      control: 'text',
    },
    headingLevel: {
      description: 'Level of the title\'s heading, to fit the page\'s outline. Doesn\'t change its size',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    dots: {
      description: 'Connects each label to its value with a row of dots',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the title and values',
      control: 'boolean',
    },
    id: {
      description: 'Id of the list, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = {};

export const WithoutDots = {
  args: {
    dots: false
  }
};

export const WithoutTitle = {
  args: {
    title: undefined
  }
};

export const WithoutBlur = {
  args: {
    blur: false
  }
};

/** Long labels and values wrap onto more lines. */
export const LongText = {
  args: {
    items: [
      { label: 'Cargo', value: 'Refined ore, medical supplies and forty tons of freeze-dried coffee' },
      { label: 'Estimated time until arrival at the colony', value: '14 months, 6 days' },
      { label: 'Crew', value: '7' },
    ]
  }
};

const LiveDemo = ({ items, ...args }) => {
  const [distance, setDistance] = useState(9990);

  useEffect(() => {
    const timer = setInterval(() => setDistance((current) => current + 1), 500);
    return () => clearInterval(timer);
  }, []);

  return <SpecList {...args} items={[...items, { label: 'Distance', value: `${distance} km` }]} />;
};

/** Values update whenever you pass new `items`, such as from state. */
export const LiveValue = {
  parameters: {
    docs: {
      source: {
        code: `import { useEffect, useState } from 'react';
import { SpecList } from 'react-futuristic-retro-ui';

const Journey = () => {
  const [distance, setDistance] = useState(9990);

  useEffect(() => {
    const timer = setInterval(() => setDistance((current) => current + 1), 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <SpecList
      title="Vessel"
      items={[
        { label: 'Designation', value: 'Mammoth' },
        { label: 'Distance', value: \`\${distance} km\` },
      ]}
    />
  );
};`,
      },
    },
  },
  render: (args) => <LiveDemo {...args} />,
  play: async ({ canvas }) => {
    const value = canvas.getByText(/km$/);
    const getDistance = () => parseInt(value.textContent, 10);
    const start = getDistance();

    // Checks the same element more than once, so it has to update in place and keep updating
    await waitFor(() => expect(getDistance()).toBeGreaterThan(start), { timeout: 3000 });
    const next = getDistance();
    await waitFor(() => expect(getDistance()).toBeGreaterThan(next), { timeout: 3000 });
    await expect(value).toBeInTheDocument();
    await expect(canvas.getByText('Mammoth')).toBeInTheDocument();
  },
};

export const InsidePanel = {
  parameters: {
    docs: {
      source: {
        code: `import { Panel, SpecList } from 'react-futuristic-retro-ui';

<Panel title="Ship's log">
  <SpecList
    title="Vessel"
    items={[
      { label: 'Designation', value: 'Mammoth' },
      { label: 'Type', value: 'Commodore-class star freighter' },
      { label: 'Status', value: 'In transit' },
    ]}
  />
</Panel>`,
      },
    },
  },
  render: (args) => (
    <Panel title="Ship's log">
      <SpecList {...args} />
    </Panel>
  ),
};
