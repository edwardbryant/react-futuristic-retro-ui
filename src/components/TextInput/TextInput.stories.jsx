import { useState } from 'react';
import { Button } from '../Button';
import TextInput from './TextInput';

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  args: { 'aria-label': 'Ship name', placeholder: 'Ship name' },
  argTypes: {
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
      description: "Id of the `<input>` itself, for its label's `htmlFor`, tests, styles or scripts",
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

/* A visible label, and a Button beside it */
export const WithLabel = {
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, TextInput } from 'react-futuristic-retro-ui';

const ShipForm = ({ onSave }) => {
  const [name, setName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="ship-name">Ship name</label>
      <TextInput
        id="ship-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Button type="submit">Save</Button>
    </form>
  );
};`,
      },
    },
  },
  args: {
    'aria-label': undefined,
    placeholder: undefined
  },
  render: (args) => (
    <div style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' }}>
      <label htmlFor="ship-name" style={{ display: 'block', marginBottom: 8 }}>Ship name</label>
      <div style={{ display: 'flex', gap: 8 }}>
        <TextInput {...args} id="ship-name" />
        <Button size={args.size}>Save</Button>
      </div>
    </div>
  ),
};

const ErrorMessageDemo = (args) => {
  const [error, setError] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = event.currentTarget.elements.shipName.value.trim();
    setError(name.length < 3 ? 'Use at least 3 characters' : undefined);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' }}
    >
      <label htmlFor="new-ship-name" style={{ display: 'block', marginBottom: 8 }}>Ship name</label>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <TextInput
          {...args}
          id="new-ship-name"
          name="shipName"
          error={error}
          onChange={() => setError(undefined)}
        />
        <Button type="submit" size={args.size}>Save</Button>
      </div>
    </form>
  );
};

/**
 * Checks the text when the form is submitted. Press Save with fewer than 3 characters to see the
 * message, then type to clear it. `alignItems` stops the button stretching when the message appears.
 */
export const ErrorMessage = {
  parameters: {
    controls: { exclude: ['error', 'id', 'onChange'] },
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, TextInput } from 'react-futuristic-retro-ui';

const ShipForm = () => {
  const [error, setError] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = event.currentTarget.elements.shipName.value.trim();
    setError(name.length < 3 ? 'Use at least 3 characters' : undefined);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="ship-name">Ship name</label>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <TextInput
          id="ship-name"
          name="shipName"
          error={error}
          onChange={() => setError(undefined)}
        />
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
};`,
      },
    },
  },
  args: {
    'aria-label': undefined,
    placeholder: undefined,
    defaultValue: 'M'
  },
  render: (args) => <ErrorMessageDemo {...args} />,
};

/* Columns come from the size options in argTypes. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'Placeholder', props: { defaultValue: undefined, placeholder: 'Ship name' } },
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
        color: 'var(--fr-theme-300)',
        fontFamily: 'var(--fr-font-display)',
      }}
    >
      {states.flatMap(({ label, props }) =>
        meta.argTypes.size.options.map((size) => (
          <label
            key={`${label}-${size}`}
            style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 8 }}
          >
            {label} / {size}
            <TextInput size={size} defaultValue="Mastodon" {...props} />
          </label>
        ))
      )}
    </div>
  ),
};
