import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import { Button } from '../Button';
import { FaderHorizontal } from '../Fader';
import { ProgressBasic } from '../ProgressBasic';
import SlideSwitch from './SlideSwitch';

const meta = {
  title: 'Components/SlideSwitch',
  component: SlideSwitch,
  args: { title: 'Autopilot' },
  argTypes: {
    title: {
      description: 'Says what the switch is for, shown to the left of it. Clicking it flips the switch',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    checked: {
      description: "Whether it's on, if your app keeps track of it. Update it in `onChange`",
      control: false,
    },
    defaultChecked: {
      description: 'Whether it starts on, if the switch keeps track of it. Off by default',
      control: false,
    },
    onChange: {
      description: "Runs when it's flipped. Whether it's now on is `event.target.checked`",
      control: false,
    },
    variant: {
      description: "Background of the tab: 'default' is one solid color, and 'accent' has diagonal stripes",
      control: 'select',
      options: ['default', 'accent'],
    },
    size: {
      description: "'small' is as tall as a fader's handle, and lines up with ProgressBasic too. 'medium' and 'large' are the same height as a Button of that size",
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    blur: {
      description: 'Adds a soft glow to the track and tab',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: "Id of the `<input>` itself, for tests, styles or scripts. Made for you if you don't set one",
      control: 'text',
    },
  },
};

export default meta;

/** Click the switch or its title, or press Space. */
export const Default = {
  args: {
    onChange: fn()
  },
};

/** Set `defaultChecked` to start with it on. */
export const On = {
  args: {
    defaultChecked: true
  }
};

/** Diagonal stripes on the tab, like the accent `Button`. */
export const Accent = {
  args: {
    variant: 'accent',
    defaultChecked: true
  }
};

/** `medium` and `large` are the same height as a `Button` of that size. */
export const Sizes = {
  parameters: {
    controls: { exclude: ['title', 'size'] },
    docs: {
      source: {
        code: `import { Button, SlideSwitch } from 'react-futuristic-retro-ui';

<SlideSwitch title="Small" size="small" />

<SlideSwitch title="Medium" size="medium" />
<Button size="medium">Engage</Button>

<SlideSwitch title="Large" size="large" />
<Button size="large">Engage</Button>`,
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 24 }}>
      <SlideSwitch {...args} title="Small" size="small" />
      {['medium', 'large'].map((size) => (
        <div key={size} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
          <SlideSwitch {...args} title={size} size={size} defaultChecked />
          <Button size={size}>Engage</Button>
        </div>
      ))}
    </div>
  ),
};

const ControlledDemo = (args) => {
  const [isOn, setIsOn] = useState(true);

  return (
    <SlideSwitch
      {...args}
      title={`Shields ${isOn ? 'up' : 'down'}`}
      checked={isOn}
      onChange={(event) => setIsOn(event.target.checked)}
    />
  );
};

/** Pass `checked` and `onChange` if your app keeps track of whether it's on. */
export const Controlled = {
  parameters: {
    controls: { exclude: ['title'] },
    docs: {
      source: {
        code: `import { useState } from 'react';
import { SlideSwitch } from 'react-futuristic-retro-ui';

const Shields = () => {
  const [isOn, setIsOn] = useState(true);

  return (
    <SlideSwitch
      title={\`Shields \${isOn ? 'up' : 'down'}\`}
      checked={isOn}
      onChange={(event) => setIsOn(event.target.checked)}
    />
  );
};`,
      },
    },
  },
  render: (args) => <ControlledDemo {...args} />,
};

/** `small` matches the faders and `ProgressBasic`. */
export const WithFaderAndProgress = {
  parameters: {
    docs: {
      source: {
        code: `import { FaderHorizontal, ProgressBasic, SlideSwitch } from 'react-futuristic-retro-ui';

<FaderHorizontal title="Echo" defaultValue={60} unit="%" />
<SlideSwitch title="Loop" defaultChecked />

<div style={{ display: 'flex', alignItems: 'center' }}>
  <SlideSwitch accessibleLabel="Coolant pump" />
  <ProgressBasic title="Coolant" value={60} style={{ flex: 1 }} />
</div>`,
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 16, maxWidth: 320 }}>
      <FaderHorizontal title="Echo" defaultValue={60} unit="%" style={{ width: '100%' }} />
      <SlideSwitch {...args} title="Loop" defaultChecked />
      <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <SlideSwitch {...args} title={undefined} accessibleLabel="Coolant pump" />
        <ProgressBasic title="Coolant" value={60} style={{ flex: 1 }} />
      </div>
    </div>
  ),
};

export const Disabled = {
  args: {
    disabled: true
  }
};

export const DisabledOn = {
  args: {
    disabled: true,
    defaultChecked: true
  }
};

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Autopilot'
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch', { name: 'Autopilot' })).toBeVisible();
  },
};

export const NoBlur = {
  args: {
    blur: false
  }
};

/* Only a test, so it isn't shown in Storybook */
export const InForm = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <form>
      <SlideSwitch {...args} name="field" value="autopilot" />
      <button type="reset">Reset</button>
    </form>
  ),
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('switch');
    const getValue = () => new FormData(canvasElement.querySelector('form')).get('field');
    await expect(getValue()).toBe(null);
    await userEvent.click(input);
    await expect(getValue()).toBe('autopilot');
    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
    await expect(getValue()).toBe(null);
    await expect(input).not.toBeChecked();
  },
};

/* Only a test, so it isn't shown in Storybook. Its clicks would make sounds each time the story opened. */
export const Flipping = {
  tags: ['!dev', '!autodocs'],
  args: {
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('switch', { name: 'Autopilot' });
    await expect(input).not.toBeChecked();
    await userEvent.click(input);
    await expect(input).toBeChecked();
    await userEvent.click(canvas.getByText('Autopilot'));
    await expect(input).not.toBeChecked();
    await userEvent.keyboard(' ');
    await expect(input).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(3);
  },
};
