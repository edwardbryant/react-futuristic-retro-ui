import { useEffect, useState } from 'react';
import ProgressModules from './ProgressModules';

const meta = {
  title: 'Progress Indicators/ProgressModules',
  component: ProgressModules,
  args: { value: 60 },
  argTypes: {
    value: {
      description: 'Progress so far, from 0 to max',
      control: { type: 'range', min: 0, max: 100 },
    },
    max: {
      description: 'The value that counts as complete',
      control: 'number',
    },
    label: {
      description: 'Shown above the squares, and names the progress bar for screen readers',
      control: 'text',
    },
    columns: {
      description: 'Number of squares across. They grow to fill the width',
      control: { type: 'number', min: 1 },
    },
    rows: {
      description: 'Number of squares down',
      control: { type: 'number', min: 1 },
    },
    blink: {
      description: 'Makes some of the full squares brighten now and then',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the squares',
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = {};

export const Empty = {
  args: {
    value: 0
  }
};

export const Complete = {
  args: {
    value: 100
  }
};

export const CustomGrid = {
  args: {
    label: 'Fuel cells',
    columns: 16,
    rows: 2
  }
};

const RunningDemo = (args) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value >= 128) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 60 + Math.random() * 200);
    return () => clearTimeout(timer);
  }, [value]);

  return <ProgressModules {...args} value={value} max={128} />;
};

/* Fills one square at a time at an uneven pace, as real progress might */
export const Running = {
  parameters: {
    controls: { exclude: ['value', 'max'] }
  },
  render: (args) => <RunningDemo {...args} />,
};

/* Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'No blink', props: { blink: false } },
];

export const AllVariations = {
  parameters: {
    controls: { disable: true }
  },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {states.flatMap(({ label, props }) =>
        [0, 60, 100].map((value) => (
          <ProgressModules key={`${label}-${value}`} label={label} value={value} {...props} />
        ))
      )}
    </div>
  ),
};
