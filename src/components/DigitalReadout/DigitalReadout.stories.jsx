import { useEffect, useState } from 'react';
import { expect } from 'storybook/test';
import { Button } from '../Button';
import DigitalReadout from './DigitalReadout';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Shows a number in a bordered box, with digits made of seven segments like an old digital
clock.

~~~jsx
import { DigitalReadout } from 'react-futuristic-retro-ui';

<DigitalReadout title="Altitude" value={1984} digits={6} />
<DigitalReadout title="Ship time" value="12:45" size="large" />
~~~

- \`digits\` is the fewest digits to have room for. Set it to the longest number you expect, so the box stays
  the same size. A minus sign takes up one, but dots and colons don't.
- \`leadingZeros\` fills the empty digits with zeros, such as \`001984\`.
- \`value\` can also be text, such as \`"3.50"\` or \`"12:45"\`. It can have digits, spaces and \`-\`, \`.\`, \`,\` or
  \`:\`. Anything else is left blank.
- \`size\` is \`small\`, \`medium\` or \`large\`. \`small\` is as tall as a medium \`Button\`.

Screen readers can read the number, but don't announce when it changes.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/DigitalReadout',
  component: DigitalReadout,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  // Number controls without a value here start at 0 instead of the component's default
  args: {
    value: 1984,
    digits: 4,
    title: 'Altitude',
  },
  argTypes: {
    value: {
      description: "The number to show. Use text to control how it's written, such as '3.50' or '12:45'. It can have digits, spaces and `-`, `.`, `,` or `:`. Anything else is left blank",
      control: 'text',
    },
    digits: {
      description: 'The fewest digits to have room for, so the box stays the same size as the number changes. A minus sign takes up one. Grows to fit a longer number',
      control: { type: 'number', min: 1 },
    },
    leadingZeros: {
      description: 'Fills empty digits with zeros, such as 0042',
      control: 'boolean',
    },
    title: {
      description: 'Shown above the box',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    size: {
      description: 'How big the box and its digits are',
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
    },
    blur: {
      description: 'Adds a soft glow to the digits',
      control: 'boolean',
    },
    id: {
      description: 'Id of the readout, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Default = {};

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Altitude',
  },
};

/** Set `digits` to the longest number you expect, so the box doesn't change size. */
export const EmptyDigits = {
  args: {
    value: 42,
    digits: 6,
  },
};

export const LeadingZeros = {
  args: {
    value: 42,
    digits: 6,
    leadingZeros: true,
  },
};

/** Use text to keep a zero at the end, such as `value={speed.toFixed(2)}`. */
export const Decimals = {
  args: {
    title: 'Velocity',
    value: '-3.50',
  },
};

export const Time = {
  args: {
    title: 'Ship time',
    value: '12:45',
  },
};

/** The small size is as tall as a medium `Button`. */
export const Sizes = {
  parameters: {
    controls: { exclude: ['size', 'title', 'accessibleLabel'] },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 24 }}>
      <DigitalReadout {...args} title="Small" size="small" />
      <Button>Reset</Button>
      <DigitalReadout {...args} title="Medium" size="medium" />
      <DigitalReadout {...args} title="Large" size="large" />
    </div>
  ),
};

const CountdownDemo = (args) => {
  const [seconds, setSeconds] = useState(600);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((current) => (current > 0 ? current - 1 : 600)), 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (number) => String(number).padStart(2, '0');
  return <DigitalReadout {...args} value={`${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`} />;
};

export const Countdown = {
  args: {
    title: 'Self-destruct',
    size: 'large',
  },
  parameters: {
    controls: { exclude: ['value'] },
    docs: {
      source: {
        code: `import { DigitalReadout } from 'react-futuristic-retro-ui';

const pad = (number) => String(number).padStart(2, '0');

<DigitalReadout
  title="Self-destruct"
  value={\`\${pad(Math.floor(seconds / 60))}:\${pad(seconds % 60)}\`}
  size="large"
/>`,
      },
    },
  },
  render: (args) => <CountdownDemo {...args} />,
};

/* Add an entry here for each new on/off prop. */
const states = [
  { name: 'Default', props: {} },
  { name: 'Leading zeros', props: { leadingZeros: true } },
  { name: 'No blur', props: { blur: false } },
];

export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } },
  },
  render: () => (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 24 }}>
      {states.map(({ name, props }) => (
        <div key={name} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 24 }}>
          {['small', 'medium', 'large'].map((size) => (
            <DigitalReadout key={size} title={name} value={507} digits={5} size={size} {...props} />
          ))}
        </div>
      ))}
      <DigitalReadout title="Every digit" value="0123456789" />
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Readings = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <DigitalReadout title="Padded" value={42} digits={6} leadingZeros />
      <DigitalReadout title="Nothing" digits={3} />
      <DigitalReadout title="Seen" accessibleLabel="Heard" value={0} />
      <div style={{ width: 120 }}>
        <DigitalReadout title="Narrow" value="0123456789" />
      </div>
    </>
  ),
  play: async ({ canvas }) => {
    const readings = [['Padded', '42'], ['Nothing', 'Blank'], ['Heard', '0'], ['Narrow', '0123456789']];
    for (const [name, text] of readings) {
      const group = canvas.getByRole('group', { name });
      await expect(group.querySelector('[role=img]')).toHaveAccessibleName(text);
    }
    // The digits shrink instead of spilling out of the box
    const narrow = canvas.getByRole('group', { name: 'Narrow' });
    await expect(narrow.getBoundingClientRect().width).toBeLessThanOrEqual(120);
    await expect(narrow.querySelector('svg').getBoundingClientRect().width).toBeLessThan(120);
  },
};
