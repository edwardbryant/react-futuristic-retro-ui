import { useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import { Button } from '../Button';
import TextInput from './TextInput';

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  args: { accessibleLabel: 'Ship name', placeholder: 'Ship name' },
  argTypes: {
    title: {
      description: 'Says what the field is for, shown above it. Clicking it goes to the field',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title` or `<label>`",
      control: 'text',
    },
    instructions: {
      description: 'More help for filling in the field, shown between the title and the field',
      control: 'text',
    },
    size: {
      description: 'Size of the text and field. Each is the same height as a Button of that size',
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    width: {
      description: "A fixed width in pixels, such as `300` or `'300px'`, or a percentage of the space around it, such as `'50%'`. 320 pixels by default, and never wider than that space",
      control: 'text',
    },
    prompt: {
      description: 'Shows a > before the text, like a command line',
      control: 'boolean',
    },
    clearable: {
      description: "Adds a button at the right end that clears the text. It's hidden while the field is empty, read-only or disabled",
      control: 'boolean',
    },
    error: {
      description: "Says what's wrong with the text, shown in a striped row attached under the field. Screen readers announce it when it appears. Use `true` to show only the stripes, such as when the message is somewhere else",
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the text and border',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds for the clear button, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: "Id of the `<input>` itself, for a `<label htmlFor>`, tests, styles or scripts. Made for you if you don't set one",
      control: 'text',
    },
    placeholder: { control: 'text' },
    readOnly: { control: 'boolean' },
    disabled: { control: 'boolean' },
    // Logs typing in the Actions panel. As an arg, it would show up in the Docs code examples.
    onChange: { action: 'change' },
  },
};

export default meta;

export const Default = {};

export const Filled = {
  args: {
    defaultValue: 'Mastodon'
  }
};

export const WithoutPrompt = {
  args: {
    prompt: false
  }
};

/* The button appears once there's text to clear. Clearing it runs `onChange`, like deleting the text. */
export const Clearable = {
  args: {
    defaultValue: 'Mastodon',
    clearable: true
  }
};

/* Pass the message while the text is wrong, and nothing once it's fixed */
export const WithError = {
  args: {
    defaultValue: 'M',
    error: 'Use at least 3 characters'
  }
};

/* `true` shows only the stripes, for when the message is somewhere else, such as an `AlertBanner` */
export const WithErrorNoMessage = {
  args: {
    defaultValue: 'M',
    error: true
  }
};

export const Small = {
  args: {
    size: 'small'
  }
};

export const Large = {
  args: {
    size: 'large'
  }
};

export const FixedWidth = {
  args: {
    width: 200
  }
};

export const PercentageWidth = {
  args: {
    width: '50%'
  }
};

export const Disabled = {
  args: {
    defaultValue: 'Mastodon',
    disabled: true
  }
};

export const WithTitle = {
  args: {
    accessibleLabel: undefined,
    placeholder: undefined,
    title: 'Ship name'
  }
};

/* Screen readers read the instructions after the title */
export const WithInstructions = {
  args: {
    accessibleLabel: undefined,
    placeholder: undefined,
    title: 'Ship name',
    instructions: 'Shown to other ships in the fleet. You can change it later.'
  }
};

const ErrorMessageDemo = (args) => {
  const [error, setError] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = event.currentTarget.elements.shipName.value.trim();
    setError(name.length < 3 ? 'That name is too short' : undefined);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', justifyItems: 'start', gap: 16 }}>
      <TextInput {...args} name="shipName" error={error} onChange={() => setError(undefined)} />
      <Button type="submit" size={args.size}>Save</Button>
    </form>
  );
};

/**
 * Checks the text when the form is submitted. Press Save with fewer than 3 characters to see the
 * message, then type to clear it.
 */
export const ErrorMessage = {
  parameters: {
    controls: { exclude: ['error', 'onChange'] },
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, TextInput } from 'react-futuristic-retro-ui';

const ShipForm = () => {
  const [error, setError] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = event.currentTarget.elements.shipName.value.trim();
    setError(name.length < 3 ? 'That name is too short' : undefined);
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextInput
        title="Ship name"
        instructions="Use at least 3 characters."
        name="shipName"
        error={error}
        onChange={() => setError(undefined)}
      />
      <Button type="submit">Save</Button>
    </form>
  );
};`,
      },
    },
  },
  args: {
    accessibleLabel: undefined,
    placeholder: undefined,
    title: 'Ship name',
    instructions: 'Use at least 3 characters.',
    defaultValue: 'M'
  },
  render: (args) => <ErrorMessageDemo {...args} />,
};

/* Columns come from the size options in argTypes. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'Placeholder', props: { defaultValue: undefined, placeholder: 'Ship name' } },
  { label: 'Instructions', props: { instructions: 'Shown to other ships.' } },
  { label: 'No prompt', props: { prompt: false } },
  { label: 'Clearable', props: { clearable: true } },
  { label: 'Error', props: { error: 'Already in use' } },
  { label: 'Error, no message', props: { error: true } },
  { label: 'No blur', props: { blur: false } },
  { label: 'Read only', props: { readOnly: true } },
  { label: 'Disabled', props: { disabled: true } },
];

export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${meta.argTypes.size.options.length}, minmax(0, 320px))`,
        alignItems: 'start',
        gap: 16,
      }}
    >
      {states.flatMap(({ label, props }) =>
        meta.argTypes.size.options.map((size) => (
          <TextInput
            key={`${label}-${size}`}
            title={`${label} / ${size}`}
            size={size}
            defaultValue="Mastodon"
            {...props}
          />
        ))
      )}
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Clearing = {
  tags: ['!dev', '!autodocs'],
  args: {
    clearable: true,
    defaultValue: 'Mastodon',
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Ship name' });
    await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(canvas.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
    await userEvent.type(input, 'M');
    await expect(canvas.getByRole('button', { name: 'Clear' })).toBeVisible();
  },
};

/* Only a test, so it isn't shown in Storybook */
export const ErrorMessageTest = {
  tags: ['!dev', '!autodocs'],
  render: ErrorMessage.render,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'M');
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('That name is too short');
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription('That name is too short');
    await userEvent.type(input, 'a');
    await expect(input).toBeValid();
    await waitFor(() => expect(canvas.queryByText('That name is too short')).not.toBeInTheDocument());
  },
};

/* Only a test, so it isn't shown in Storybook */
export const InForm = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <form>
      <TextInput {...args} name="field" defaultValue="Mastodon" clearable />
      <button type="reset">Reset</button>
    </form>
  ),
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('textbox');
    const getValue = () => new FormData(canvasElement.querySelector('form')).get('field');
    await expect(getValue()).toBe('Mastodon');
    await userEvent.type(input, ' II');
    await expect(getValue()).toBe('Mastodon II');
    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
    await expect(getValue()).toBe('Mastodon');
    await expect(input).toHaveValue('Mastodon');
  },
};
