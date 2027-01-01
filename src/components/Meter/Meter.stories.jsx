import { useEffect, useState } from 'react';
import { expect } from 'storybook/test';
import ProgressBasic from '../ProgressBasic/ProgressBasic';
import Meter from './Meter';

const LOW_OXYGEN = [
  { value: 25, warn: 'below' },
  { value: 10, warn: 'below', type: 'urgent' },
];

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Shows a reading that goes up and down, such as fuel or temperature. For a task that finishes,
use \`ProgressBasic\` instead.

~~~jsx
import { Meter } from 'react-futuristic-retro-ui';

<Meter
  title="Oxygen"
  value={18}
  unit="%"
  thresholds={[
    { value: 25, warn: 'below' },
    { value: 10, warn: 'below', type: 'urgent' },
  ]}
/>
~~~

- \`thresholds\` marks each value on the bar. With \`warn: 'below'\` (or \`'above'\`), the meter gets
  brighter and shows a warning icon while the value is past it. \`type: 'urgent'\` adds a striped frame
  and a pulsing title. A plain number, such as \`50\`, only adds a mark.
- \`min\` and \`max\` set the scale, which is from \`0\` to \`100\` unless you change it.
- \`unit\` is shown right after the value. Start it with a space to leave a gap, such as \`" kPa"\`.
- \`titleWidth\` lines up the bars in a stack. Set the same width on each one, such as \`150\`, with room for
  the longest title. \`ProgressBasic\` has it too.

Screen readers can read the value and its level, but don't announce when it changes. If people need to
act right away, show an \`AlertBanner\` too.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Meter',
  component: Meter,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  // Number controls without a value here start at 0 instead of the component's default
  args: {
    value: 82,
    min: 0,
    max: 100,
    title: 'Oxygen',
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
    title: {
      description: 'Shown before the bar',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    titleWidth: {
      description: "Width of the title including its icon, in pixels or as a CSS length. Set the same width on each one in a stack to line up their bars. Grows to fit a longer title. The title's own width by default",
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
      description: "Adds a soft glow to the bar, and to the title and border when it's urgent",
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

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Oxygen'
  }
};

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
    title: 'Core temp',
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
    title: 'Cabin pressure',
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
    title: 'Water',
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

/* The same `titleWidth` on each one lines up their bars. It works with ProgressBasic too. */
export const Stacked = {
  args: {
    titleWidth: 150
  },
  parameters: {
    controls: { include: ['titleWidth', 'blur'] },
    docs: {
      source: {
        code: `import { Meter, ProgressBasic } from 'react-futuristic-retro-ui';

<Meter title="Oxygen" value={82} unit="%" titleWidth={150} />
<Meter title="Cabin humidity" value={45} unit="%" titleWidth={150} />
<ProgressBasic title="Refueling" value={60} titleWidth={150} />`,
      },
    },
  },
  render: ({ titleWidth, blur }) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Meter title="Oxygen" value={82} unit="%" titleWidth={titleWidth} blur={blur} />
      <Meter title="Cabin humidity" value={45} unit="%" titleWidth={titleWidth} blur={blur} />
      <ProgressBasic title="Refueling" value={60} titleWidth={titleWidth} blur={blur} />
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

<Meter title="Oxygen" value={oxygen} unit="%" thresholds={thresholds} />`,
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
            title={name}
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

/* Only a test, so it isn't shown in Storybook */
export const Readings = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <Meter title="High" value={150} unit="%" />
      <Meter title="Low" value={-20} unit="%" />
      <Meter title="At the limit" value={25} thresholds={LOW_OXYGEN} />
      <Meter title="Past one" value={24} thresholds={LOW_OXYGEN} />
      <Meter title="Past both" value={5} thresholds={LOW_OXYGEN} />
      <Meter title="Unordered" value={5} thresholds={LOW_OXYGEN.toReversed()} />
    </>
  ),
  play: async ({ canvas }) => {
    const readings = [
      // The bar stops at the end, but the text still says the real value
      ['High', '100', '150%'],
      ['Low', '0', '-20%'],
      ['At the limit', '25', '25'],
      ['Past one', '24', '24, warning'],
      ['Past both', '5', '5, urgent'],
      ['Unordered', '5', '5, urgent'],
    ];
    for (const [name, now, text] of readings) {
      const meter = canvas.getByRole('meter', { name });
      await expect(meter).toHaveAttribute('aria-valuenow', now);
      await expect(meter).toHaveAttribute('aria-valuetext', text);
    }
  },
};
