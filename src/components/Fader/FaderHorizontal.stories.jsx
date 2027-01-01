import { useState } from 'react';
import { expect, fireEvent, fn, userEvent } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import FaderHorizontal from './FaderHorizontal';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A slider that moves left and right, like a crossfader on a mixing desk. People can drag it, click the track or use the arrow
keys:

~~~jsx
import { FaderHorizontal } from 'react-futuristic-retro-ui';

<FaderHorizontal
  title="Crossfade"
  value={mix}
  onChange={(event) => setMix(event.target.valueAsNumber)}
/>
~~~

- \`min\` and \`max\` set the scale, which is from \`0\` to \`100\` unless you change it. \`step\` is the smallest
  change, which is \`1\` by default.
- \`unit\` is shown right after the value. For anything else, \`formatValue\` returns the text to show, such
  as \`\`(value) => (value === 0 ? 'Off' : \`\${value} dB\`)\`\`.
- It fills the width it's given.

Give it a \`title\`, or an \`accessibleLabel\` if there's no visible text. It's an \`<input type="range">\` underneath,
so it works in forms, and also accepts all native \`<input>\` attributes, such as \`disabled\` and \`name\`.
\`className\` and \`style\` go on the box around it.
`;

const meta = {
  title: 'Components/FaderHorizontal',
  component: FaderHorizontal,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { title: 'Crossfade', defaultValue: 72, unit: '%' },
  argTypes: {
    title: {
      description: 'Says what the fader is for, shown above it',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    value: {
      description: 'The value, if your app keeps track of it. Update it in `onChange`',
      control: 'number',
    },
    defaultValue: {
      description: 'The starting value, if the fader keeps track of it. The same as `min` by default',
      control: 'number',
    },
    min: {
      description: 'Value at the left',
      control: 'number',
    },
    max: {
      description: 'Value at the right',
      control: 'number',
    },
    step: {
      description: 'The smallest change in value. 1 by default',
      control: 'number',
    },
    unit: {
      description: "Shown right after the value, such as '%'. Start it with a space to leave a gap, such as ' dB'",
      control: 'text',
    },
    formatValue: {
      description: 'Returns the text to show for a value, instead of the number and `unit`. Screen readers read it too',
      control: false,
    },
    onChange: {
      description: 'Runs as the fader moves. The new value is `event.target.valueAsNumber`',
      control: false,
    },
    blur: {
      description: 'Adds a soft glow to the track and handle',
      control: 'boolean',
    },
    sound: {
      description: 'Plays a sound as the handle moves, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: "Id of the `<input>` itself, for tests, styles or scripts. Made for you if you don't set one",
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

/** Drag the handle, click the track, or use the arrow keys. */
export const Default = {
  args: {
    onChange: fn()
  },
};

/** Set a width with `style` or `className`. */
export const Width = {
  args: {
    style: { width: 160 }
  }
};

const formatPan = (value) => {
  if (value === 0) return 'C';
  return value < 0 ? `L${-value}` : `R${value}`;
};

/** `formatValue` returns the text to show, such as left, center or right. */
export const FormattedValue = {
  args: {
    title: 'Pan',
    min: -50,
    max: 50,
    defaultValue: 0,
    formatValue: formatPan
  }
};

/** A small `step` allows finer control. */
export const Step = {
  args: {
    title: 'Rate',
    min: 0,
    max: 2,
    step: 0.05,
    defaultValue: 0.6,
    unit: ' Hz'
  }
};

const ControlledDemo = (args) => {
  const [value, setValue] = useState(50);

  return <FaderHorizontal {...args} value={value} onChange={(event) => setValue(event.target.valueAsNumber)} />;
};

/** Pass `value` and `onChange` if your app keeps track of the value. */
export const Controlled = {
  args: {
    defaultValue: undefined
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { FaderHorizontal } from 'react-futuristic-retro-ui';

const Volume = () => {
  const [value, setValue] = useState(50);

  return (
    <FaderHorizontal
      title="Crossfade"
      unit="%"
      value={value}
      onChange={(event) => setValue(event.target.valueAsNumber)}
    />
  );
};`,
      },
    },
  },
  render: (args) => <ControlledDemo {...args} />,
};

export const Disabled = {
  args: {
    disabled: true
  }
};

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Crossfade'
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};

/**
 * Inside a `SoundProvider`, it clicks like a ratchet as it moves. Use your own sound by passing it as
 * `slide`, or `null` to turn it off. See [SoundProvider](?path=/docs/components-soundprovider--docs) for
 * all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { FaderHorizontal } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <FaderHorizontal title="Crossfade" defaultValue={72} unit="%" />
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
};

/* Only a test, so it isn't shown in Storybook */
export const FormReset = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <form>
      <FaderHorizontal {...args} name="amount" defaultValue={20} />
      <button type="reset">Reset</button>
    </form>
  ),
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('slider', { name: 'Crossfade' });
    const getAmount = () => new FormData(canvasElement.querySelector('form')).get('amount');
    await fireEvent.change(input, { target: { value: 70 } });
    await expect(getAmount()).toBe('70');
    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
    await expect(await canvas.findByText('20%')).toBeVisible();
    await expect(getAmount()).toBe('20');
  },
};

/* Only a test, so it isn't shown in Storybook. Its move would make a sound each time the story opened. */
export const Moving = {
  tags: ['!dev', '!autodocs'],
  args: {
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('slider', { name: 'Crossfade' });
    await fireEvent.change(input, { target: { value: 35 } });
    await expect(input).toHaveValue('35');
    await expect(input).toHaveAttribute('aria-valuetext', '35%');
    await expect(canvas.getByText('35%')).toBeVisible();
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
};
