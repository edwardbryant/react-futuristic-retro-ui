import { useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import { Button } from '../Button';
import { TextInput } from '../TextInput';
import SingleSelect from './SingleSelect';

const DESTINATIONS = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn'];

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A field that opens a menu of options. It matches \`TextInput\`, with the same sizes, \`title\`,
\`instructions\` and \`error\`.

~~~jsx
import { SingleSelect } from 'react-futuristic-retro-ui';

<SingleSelect
  title="Airlock"
  options={[
    { value: 'cargo', label: 'Cargo airlock' },
    { value: 'medical', label: 'Medical airlock', disabled: true },
  ]}
  onChange={(event) => setAirlock(event.target.value)}
/>
~~~

- \`options\` can also be a list of text, such as \`['Earth', 'Mars']\`, if the values are the same as the labels.
- \`defaultValue\` is the option it starts with. To keep track of the value yourself, use \`value\` and \`onChange\`.
- In a form, give it a \`name\`. \`required\` stops the form being sent until an option is chosen.

The arrow keys, Home and End move through the menu, and typing the start of an option goes to it. Enter,
Space or Tab chooses it, and Escape closes the menu.

Give it a \`title\`, or an \`accessibleLabel\` if there's no visible text. Also accepts all native \`<button>\`
attributes, such as \`disabled\`. \`className\` and \`style\` go on the box around it.
`;

const meta = {
  title: 'Components/SingleSelect',
  component: SingleSelect,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    title: 'Destination',
    options: DESTINATIONS,
  },
  argTypes: {
    options: {
      description: 'The choices, in order. Use an object if the text to show is different from the value, or to stop one being chosen: `{ value, label, disabled }`',
      control: 'object',
    },
    value: {
      description: "Value of the chosen option, if your app keeps track of it. Update it in `onChange`. Use '' for none",
      control: false,
    },
    defaultValue: {
      description: 'Value of the option it starts with, if the field keeps track of it. None by default',
      control: false,
    },
    placeholder: {
      description: 'Shown until an option is chosen',
      table: { defaultValue: { summary: "'Select'" } },
      control: 'text',
    },
    title: {
      description: 'Says what the field is for, shown above it. Clicking it goes to the field',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title` or `<label>`",
      control: 'text',
    },
    instructions: {
      description: 'More help for choosing, shown between the title and the field',
      control: 'text',
    },
    size: {
      description: 'Size of the text and field. Each is the same height as a TextInput or Button of that size',
      table: { defaultValue: { summary: "'medium'" } },
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    width: {
      description: "A fixed width in pixels, such as `300` or `'300px'`, or a percentage of the space around it, such as `'50%'`. 320 pixels by default, and never wider than that space",
      control: 'text',
    },
    prompt: {
      description: 'Shows a > before the text, like a command line',
      table: { defaultValue: { summary: "true" } },
      control: 'boolean',
    },
    required: {
      description: 'Stops a form being sent until an option is chosen',
      table: { defaultValue: { summary: "false" } },
      control: 'boolean',
    },
    error: {
      description: "Says what's wrong with the choice, shown in a striped row attached under the field. Screen readers announce it when it appears. Use `true` to show only the stripes, such as when the message is somewhere else",
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the text, border and menu',
      table: { defaultValue: { summary: "true" } },
      control: 'boolean',
    },
    sound: {
      description: 'Plays a click when the menu opens and an option is chosen, when inside a `SoundProvider`. Turn off to silence just this one',
      table: { defaultValue: { summary: "true" } },
      control: 'boolean',
    },
    id: {
      description: "Id of the field itself, for a `<label htmlFor>`, tests, styles or scripts. Made for you if you don't set one",
      control: 'text',
    },
    disabled: { control: 'boolean' },
    // Logs choices in the Actions panel. As an arg, it would show up in the Docs code examples.
    onChange: {
      description: 'Runs when a different option is chosen. Its value is `event.target.value`, which is always text',
      action: 'change',
    },
  },
};

export default meta;

export const Default = {};

export const Chosen = {
  args: {
    defaultValue: 'Mars',
  },
};

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Destination',
    placeholder: 'Choose a destination',
  },
};

/** Use objects when the value isn't the text to show, or to stop an option being chosen. */
export const LabelsAndDisabledOptions = {
  args: {
    title: 'Airlock',
    defaultValue: 2,
    options: [
      { value: 1, label: 'Forward airlock' },
      { value: 2, label: 'Cargo airlock' },
      { value: 3, label: 'Medical airlock (sealed)', disabled: true },
      { value: 4, label: 'Engineering airlock' },
    ],
  },
};

/** A long menu scrolls. Typing the start of an option goes straight to it. */
export const ManyOptions = {
  args: {
    title: 'Deck',
    options: Array.from({ length: 40 }, (_, index) => `Deck ${index + 1}`),
    defaultValue: 'Deck 12',
  },
};

/** Pass the message while the choice is wrong, and nothing once it's fixed. */
export const WithError = {
  args: {
    defaultValue: 'Saturn',
    error: 'Not enough fuel to get there',
  },
};

/** `true` shows only the stripes, for when the message is somewhere else, such as an `AlertBanner`. */
export const WithErrorNoMessage = {
  args: {
    defaultValue: 'Saturn',
    error: true,
  },
};

export const WithInstructions = {
  args: {
    instructions: 'Changing course uses extra fuel.',
  },
};

export const WithoutPrompt = {
  args: {
    prompt: false,
  },
};

export const Small = {
  args: {
    size: 'small',
  },
};

export const Large = {
  args: {
    size: 'large',
  },
};

export const FixedWidth = {
  args: {
    width: 200,
  },
};

export const Disabled = {
  args: {
    defaultValue: 'Mars',
    disabled: true,
  },
};

const ErrorMessageDemo = (args) => {
  const [error, setError] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(event.currentTarget.elements.destination.value ? undefined : 'Choose a destination first');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', justifyItems: 'start', gap: 16 }}>
      <SingleSelect {...args} name="destination" error={error} onChange={() => setError(undefined)} />
      <Button type="submit" size={args.size}>Launch</Button>
    </form>
  );
};

/**
 * Checks the choice when the form is submitted, so there's no error at first. Press Launch without
 * choosing to see the message, then choose one to clear it.
 */
export const ErrorMessage = {
  parameters: {
    controls: { exclude: ['error', 'onChange'] },
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, SingleSelect } from 'react-futuristic-retro-ui';

const LaunchForm = () => {
  const [error, setError] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    const { value } = event.currentTarget.elements.destination;
    setError(value ? undefined : 'Choose a destination first');
  };

  return (
    <form onSubmit={handleSubmit}>
      <SingleSelect
        title="Destination"
        options={['Mercury', 'Venus', 'Earth', 'Mars']}
        name="destination"
        error={error}
        onChange={() => setError(undefined)}
      />
      <Button type="submit">Launch</Button>
    </form>
  );
};`,
      },
    },
  },
  render: (args) => <ErrorMessageDemo {...args} />,
};

/**
 * Inside a `SoundProvider`, it clicks when the menu opens and when you choose an option. See
 * [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { SingleSelect } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <SingleSelect title="Destination" options={['Mercury', 'Venus', 'Earth', 'Mars']} />
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
};

/* Columns come from the size options in argTypes. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'Placeholder', props: { defaultValue: undefined } },
  { label: 'No prompt', props: { prompt: false } },
  { label: 'Error', props: { error: 'Out of range' } },
  { label: 'No blur', props: { blur: false } },
  { label: 'Disabled', props: { disabled: true } },
];

/* The TextInputs are there to compare */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } },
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
      {meta.argTypes.size.options.map((size) => (
        <TextInput key={size} title={`TextInput / ${size}`} size={size} defaultValue="Mars" />
      ))}
      {states.flatMap(({ label, props }) =>
        meta.argTypes.size.options.map((size) => (
          <SingleSelect
            key={`${label}-${size}`}
            title={`${label} / ${size}`}
            size={size}
            options={DESTINATIONS}
            defaultValue="Mars"
            {...props}
          />
        ))
      )}
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const ErrorMessageTest = {
  tags: ['!dev', '!autodocs'],
  render: ErrorMessage.render,
  play: async ({ canvas }) => {
    const field = canvas.getByRole('combobox');
    await userEvent.click(canvas.getByRole('button', { name: 'Launch' }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose a destination first');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription('Choose a destination first');
    await userEvent.click(field);
    await userEvent.click(canvas.getByRole('option', { name: 'Mars' }));
    await expect(field).not.toHaveAttribute('aria-invalid');
    await waitFor(() => expect(canvas.queryByText('Choose a destination first')).not.toBeInTheDocument());
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Choosing = {
  tags: ['!dev', '!autodocs'],
  args: {
    onChange: fn(),
  },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('combobox', { name: 'Destination' });
    await expect(field).toHaveTextContent('Select');
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument();

    await userEvent.click(field);
    await expect(field).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('listbox', { name: 'Destination' })).toBeVisible();
    await userEvent.click(canvas.getByRole('option', { name: 'Earth' }));
    await expect(field).toHaveTextContent('Earth');
    await expect(field).toHaveFocus();
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument();
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(args.onChange.mock.calls[0][0].target.value).toBe('Earth');

    // Choosing the same one again isn't a change
    await userEvent.click(field);
    await expect(canvas.getByRole('option', { name: 'Earth' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(canvas.getByRole('option', { name: 'Earth' }));
    await expect(args.onChange).toHaveBeenCalledOnce();

    // Clicking somewhere else closes it
    await userEvent.click(field);
    await userEvent.click(document.body);
    await expect(field).toHaveAttribute('aria-expanded', 'false');

    // The title goes to the field without opening it
    await userEvent.click(canvas.getByText('Destination'));
    await expect(field).toHaveFocus();
    await expect(field).toHaveAttribute('aria-expanded', 'false');
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Keyboard = {
  tags: ['!dev', '!autodocs'],
  args: {
    options: ['Mercury', { value: 'Venus', disabled: true }, 'Earth', 'Mars'],
    onChange: fn(),
  },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('combobox');
    const getActive = () => document.getElementById(field.getAttribute('aria-activedescendant'))?.textContent;
    await userEvent.tab();
    await expect(field).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}');
    await expect(getActive()).toBe('Mercury');
    await userEvent.keyboard('{ArrowDown}');
    await expect(getActive()).toBe('Earth');
    await userEvent.keyboard('{End}');
    await expect(getActive()).toBe('Mars');
    await userEvent.keyboard('{Escape}');
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.keyboard(' {End} ');
    await expect(field).toHaveTextContent('Mars');
    await expect(field).toHaveAttribute('aria-expanded', 'false');

    await userEvent.keyboard('e');
    await expect(getActive()).toBe('Earth');
    await userEvent.keyboard('{Enter}');
    await expect(field).toHaveTextContent('Earth');

    await userEvent.keyboard('{Home}');
    await userEvent.tab();
    await expect(field).toHaveTextContent('Mercury');
    await expect(field).not.toHaveFocus();
    await expect(args.onChange).toHaveBeenCalledTimes(3);
  },
};

/* Only a test, so it isn't shown in Storybook */
export const InForm = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <SingleSelect {...args} name="from" defaultValue="Earth" />
      <SingleSelect {...args} title="To" name="to" required />
      <button type="reset">Reset</button>
    </form>
  ),
  play: async ({ canvas, canvasElement }) => {
    const form = canvasElement.querySelector('form');
    const getValues = () => Object.fromEntries(new FormData(form));
    await expect(getValues()).toEqual({ from: 'Earth', to: '' });
    await expect(form.checkValidity()).toBe(false);

    for (const [name, option] of [['Destination', 'Venus'], ['To', 'Saturn']]) {
      await userEvent.click(canvas.getByRole('combobox', { name }));
      await userEvent.click(canvas.getByRole('option', { name: option }));
    }
    await expect(getValues()).toEqual({ from: 'Venus', to: 'Saturn' });
    await expect(form.checkValidity()).toBe(true);

    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
    await waitFor(() => expect(getValues()).toEqual({ from: 'Earth', to: '' }));
    await expect(canvas.getByRole('combobox', { name: 'Destination' })).toHaveTextContent('Earth');
    await expect(canvas.getByRole('combobox', { name: 'To' })).toHaveTextContent('Select');
  },
};

/* Only a test, so it isn't shown in Storybook. The app keeps the value, and ignores the change. */
export const Controlled = {
  tags: ['!dev', '!autodocs'],
  args: {
    value: 'Mars',
    onChange: fn(),
  },
  play: async ({ args, canvas, canvasElement }) => {
    const field = canvas.getByRole('combobox');
    await userEvent.click(field);
    await userEvent.click(canvas.getByRole('option', { name: 'Venus' }));
    await expect(args.onChange).toHaveBeenCalledOnce();
    await expect(field).toHaveTextContent('Mars');
    await expect(canvasElement.querySelector('input')).toHaveValue('Mars');
  },
};

/* Only a test, so it isn't shown in Storybook */
export const NearTheBottom = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => (
    <div style={{ position: 'fixed', bottom: 8, left: 8 }}>
      <SingleSelect {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByRole('combobox');
    await userEvent.click(field);
    const menu = canvas.getByRole('listbox').getBoundingClientRect();
    await expect(Math.abs(menu.bottom - field.getBoundingClientRect().top)).toBeLessThan(1);
    await expect(menu.top).toBeGreaterThanOrEqual(0);
  },
};
