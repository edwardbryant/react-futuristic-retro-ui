import { useState } from 'react';
import { expect, fireEvent, fn, userEvent } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import Knob from './Knob';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A round dial, like the volume knob on an amplifier. People can scroll over it, drag it up or
down, or use the arrow keys:

~~~jsx
import { Knob } from 'react-futuristic-retro-ui';

<Knob title="Drive" defaultValue={62} unit="%" />
<Knob title="Gain" min={-60} max={6} value={gain} onChange={(event) => setGain(event.target.valueAsNumber)} />
~~~

- \`min\` and \`max\` set the scale, which is from \`0\` to \`100\` unless you change it. \`step\` is the smallest
  change, which is \`1\` by default.
- \`unit\` is shown right after the value. For anything else, \`formatValue\` returns the text to show, such
  as \`\`(value) => (value === 0 ? 'Off' : \`\${value} dB\`)\`\`.
- \`size\` is \`small\`, \`medium\` or \`large\`.

The page doesn't scroll while someone scrolls over the knob to turn it. If people might do that by mistake, set
\`scroll={false}\`.

Give it a \`title\`, or an \`accessibleLabel\` if there's no visible text. It's an \`<input type="range">\` underneath,
so it works in forms, and also accepts all native \`<input>\` attributes, such as \`disabled\` and \`name\`.
\`className\` and \`style\` go on the box around it.
`;

const meta = {
  title: 'Components/Knob',
  component: Knob,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { title: 'Volume', defaultValue: 62, unit: '%' },
  argTypes: {
    title: {
      description: 'Says what the knob is for, shown under it',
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
      description: 'The starting value, if the knob keeps track of it. The same as `min` by default',
      control: 'number',
    },
    min: {
      description: "Value when it's turned all the way left",
      control: 'number',
    },
    max: {
      description: "Value when it's turned all the way right",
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
      description: 'Runs as the knob turns. The new value is `event.target.valueAsNumber`',
      control: false,
    },
    size: {
      description: 'Size of the knob',
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    scroll: {
      description: "Lets people turn it by scrolling over it. The page doesn't scroll while they do",
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the ring and value',
      control: 'boolean',
    },
    sound: {
      description: 'Plays a sound at each of 25 notches as the knob turns, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: "Id of the `<input>` itself, for tests, styles or scripts. Made for you if you don't set one",
      control: 'text',
    },
  },
};

export default meta;

/** Scroll over the knob, drag it up or down, or use the arrow keys. */
export const Default = {
  args: {
    onChange: fn()
  },
};

/** If the page is already scrolling when a knob arrives under the mouse, the knob doesn't turn. */
export const PageScroll = {
  parameters: { docs: { canvas: { sourceState: 'none' } } },
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('slider', { name: 'Volume' });
    await fireEvent.wheel(canvasElement, { deltaY: -200 });
    await fireEvent.wheel(input, { deltaY: -200 });
    await expect(input).toHaveValue('62');
  },
};

const SIZES = ['small', 'medium', 'large'];

export const Sizes = {
  parameters: { docs: { canvas: { sourceState: 'none' } } },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'end', gap: 32 }}>
      {SIZES.map((size) => <Knob {...args} key={size} title={size} size={size} />)}
    </div>
  ),
};

/** Set `scroll` to false if people might turn it by mistake. Dragging and the arrow keys still work. */
export const NoScroll = {
  args: {
    scroll: false
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('slider', { name: 'Volume' });
    await fireEvent.wheel(input, { deltaY: -200 });
    await expect(input).toHaveValue('62');
  },
};

/** `formatValue` returns the text to show, such as when the bottom of the scale means off. */
export const FormattedValue = {
  args: {
    title: 'Gain',
    min: -60,
    max: 6,
    defaultValue: -60,
    formatValue: (value) => (value === -60 ? 'Off' : `${value} dB`)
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

  return <Knob {...args} value={value} onChange={(event) => setValue(event.target.valueAsNumber)} />;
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
import { Knob } from 'react-futuristic-retro-ui';

const Volume = () => {
  const [value, setValue] = useState(50);

  return (
    <Knob
      title="Volume"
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
    accessibleLabel: 'Volume'
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};

/**
 * Inside a `SoundProvider`, it clicks at 25 evenly spaced notches, like a real dial, so turning it faster
 * makes it click faster. Use your own sound by passing it as `turn`, or `null` to turn it off. See [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { Knob } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <Knob title="Volume" defaultValue={62} unit="%" />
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
      <Knob {...args} name="amount" defaultValue={20} />
      <button type="reset">Reset</button>
    </form>
  ),
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('slider', { name: 'Volume' });
    const getAmount = () => new FormData(canvasElement.querySelector('form')).get('amount');
    await fireEvent.change(input, { target: { value: 70 } });
    await expect(getAmount()).toBe('70');
    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
    await expect(await canvas.findByText('20%')).toBeVisible();
    await expect(getAmount()).toBe('20');
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Dragging = {
  tags: ['!dev', '!autodocs'],
  args: {
    defaultValue: 50,
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('slider', { name: 'Volume' });
    const dial = input.parentElement;
    // Browsers only allow this for a real pointer
    dial.setPointerCapture = fn();
    const point = { button: 0, pointerId: 1, clientX: 100, clientY: 100 };

    await fireEvent.pointerDown(dial, point);
    await expect(input).toHaveFocus();
    // It takes 160 pixels to turn it all the way, so this is a quarter
    await fireEvent.pointerMove(dial, { ...point, clientY: 60 });
    await expect(input).toHaveValue('75');
    await fireEvent.pointerMove(dial, { ...point, clientX: 60 });
    await expect(input).toHaveValue('25');
    await fireEvent.pointerMove(dial, { ...point, clientY: -900 });
    await expect(input).toHaveValue('100');
    await expect(args.onChange).toHaveBeenCalledTimes(3);

    await fireEvent.lostPointerCapture(dial, point);
    await fireEvent.pointerMove(dial, point);
    await expect(input).toHaveValue('100');

    // Only the main mouse button turns it
    await fireEvent.pointerDown(dial, { ...point, button: 2 });
    await fireEvent.pointerMove(dial, { ...point, clientY: 140 });
    await expect(input).toHaveValue('100');
  },
};

/* Only a test, so it isn't shown in Storybook */
export const DisabledDragging = {
  tags: ['!dev', '!autodocs'],
  args: {
    disabled: true
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('slider', { name: 'Volume' });
    const dial = input.parentElement;
    dial.setPointerCapture = fn();
    await fireEvent.pointerDown(dial, { button: 0, pointerId: 1, clientX: 100, clientY: 100 });
    await fireEvent.pointerMove(dial, { pointerId: 1, clientX: 100, clientY: 60 });
    await fireEvent.wheel(input, { deltaY: -200 });
    await expect(input).toHaveValue('62');
  },
};

/* Only a test, so it isn't shown in Storybook. Its move would make a sound each time the story opened. */
export const Scrolling = {
  tags: ['!dev', '!autodocs'],
  args: {
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('slider', { name: 'Volume' });
    await fireEvent.wheel(input, { deltaY: -200 });
    await expect(input).toHaveValue('72');
    await expect(input).toHaveAttribute('aria-valuetext', '72%');
    await expect(canvas.getByText('72%')).toBeVisible();
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
};
