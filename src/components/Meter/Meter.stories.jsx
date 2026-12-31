import { useEffect, useState } from 'react';
import ProgressBasic from '../ProgressBasic/ProgressBasic';
import Meter from './Meter';

const LOW_OXYGEN = [
  { value: 25, warn: 'below' },
  { value: 10, warn: 'below', type: 'urgent' },
];

const meta = {
  title: 'Components/Meter',
  component: Meter,
  // Number controls without a value here start at 0 instead of the component's default
  args: {
    value: 82,
    min: 0,
    max: 100,
    label: 'Oxygen',
    unit: '%',
    thresholds: LOW_OXYGEN,
  },
  argTypes: {
    value: {
      description: 'The reading',
      control: { type: 'range', min: 0, max: 100 },
    },
    min: {
      description: 'Value at the left end of the bar',
      control: 'number',
    },
    max: {
      description: 'Value at the right end of the bar',
      control: 'number',
    },
    label: {
      description: 'Shown before the bar, and names the meter for screen readers',
      control: 'text',
    },
    labelWidth: {
      description: 'Width of the label including its icon, in pixels or as a CSS length. Set the same width on each one in a stack to line up their bars. Grows to fit a longer label',
      control: 'number',
    },
    unit: {
      description: "Shown right after the value, such as '%'. Start it with a space to leave a gap, such as ' kPa'",
      control: 'text',
    },
    thresholds: {
      description: "Marks on the bar at these values. With `warn`, the meter changes while the value is on that side, 'above' or 'below'. `type` is how serious that is: 'warning' (the default) or 'urgent'",
      control: 'object',
    },
    blur: {
      description: "Adds a soft glow to the bar, and to the label and border when it's urgent",
      control: 'boolean',
    },
    id: {
      description: 'Id of the meter, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = {};

export const Warning = {
  args: {
    value: 18
  }
};

export const Urgent = {
  args: {
    value: 6
  }
};

/* Use `warn: 'above'` for a reading that shouldn't get too high */
export const HighLimits = {
  args: {
    label: 'Core temp',
    value: 790,
    max: 1000,
    unit: '°C',
    thresholds: [
      { value: 750, warn: 'above' },
      { value: 900, warn: 'above', type: 'urgent' },
    ]
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 1000 },
    },
  },
};

/* For a reading that should stay in the middle. The scale doesn't have to start at 0. */
export const LimitsAtBothEnds = {
  args: {
    label: 'Cabin pressure',
    value: 101,
    min: 60,
    max: 140,
    unit: ' kPa',
    thresholds: [
      { value: 70, warn: 'below', type: 'urgent' },
      { value: 90, warn: 'below' },
      { value: 110, warn: 'above' },
      { value: 130, warn: 'above', type: 'urgent' },
    ]
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 60, max: 140 },
    },
  },
};

/* A plain number only marks a place on the bar */
export const MarksOnly = {
  args: {
    label: 'Water',
    value: 210,
    max: 300,
    unit: ' L',
    thresholds: [100, 200]
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 300 },
    },
  },
};

/* The same `labelWidth` on each one lines up their bars. It works with ProgressBasic too. */
export const Stacked = {
  args: {
    labelWidth: 150
  },
  parameters: {
    controls: { include: ['labelWidth', 'blur'] },
    docs: {
      source: {
        code: `import { Meter, ProgressBasic } from 'react-futuristic-retro-ui';

<Meter label="Oxygen" value={82} unit="%" labelWidth={150} />
<Meter label="Cabin humidity" value={45} unit="%" labelWidth={150} />
<ProgressBasic label="Refueling" value={60} labelWidth={150} />`,
      },
    },
  },
  render: ({ labelWidth, blur }) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Meter label="Oxygen" value={82} unit="%" labelWidth={labelWidth} blur={blur} />
      <Meter label="Cabin humidity" value={45} unit="%" labelWidth={labelWidth} blur={blur} />
      <ProgressBasic label="Refueling" value={60} labelWidth={labelWidth} blur={blur} />
    </div>
  ),
};

const ChangingDemo = (args) => {
  const [reading, setReading] = useState({ value: 40, step: -1 });

  useEffect(() => {
    const timer = setInterval(() => {
      setReading((current) => {
        const next = current.value + current.step;
        return { value: next, step: next <= 3 || next >= 40 ? -current.step : current.step };
      });
    }, 200);
    return () => clearInterval(timer);
  }, []);

  return <Meter {...args} value={reading.value} />;
};

/* Drains and refills, passing through each level */
export const Changing = {
  parameters: {
    controls: { exclude: ['value'] },
    docs: {
      source: {
        code: `import { Meter } from 'react-futuristic-retro-ui';

const thresholds = [
  { value: 25, warn: 'below' },
  { value: 10, warn: 'below', type: 'urgent' },
];

<Meter label="Oxygen" value={oxygen} unit="%" thresholds={thresholds} />`,
      },
    },
  },
  render: (args) => <ChangingDemo {...args} />,
};

/* Add an entry here for each new on/off prop. */
const states = [
  { name: 'Default', props: {} },
  { name: 'No blur', props: { blur: false } },
];

export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: ({ unit, thresholds }) => (
    <div style={{ display: 'grid', gap: 8 }}>
      {states.flatMap(({ name, props }) =>
        [82, 18, 6].map((value) => (
          <Meter
            key={`${name}-${value}`}
            label={name}
            value={value}
            unit={unit}
            thresholds={thresholds}
            {...props}
          />
        ))
      )}
    </div>
  ),
};
