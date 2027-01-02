import { expect, fn, userEvent } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import { TextInput } from '../TextInput';
import TimeSelect from './TimeSelect';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A field that opens a menu of times, and shows the chosen one in glowing digits like
[DigitalReadout](?path=/docs/components-digitalreadout--docs). It works like
[SingleSelect](?path=/docs/components-singleselect--docs), but makes its own options:

~~~jsx
import { TimeSelect } from 'react-futuristic-retro-ui';

<TimeSelect
  title="Departure"
  step={30}
  start="09:00"
  end="17:00"
  exclude={[{ from: '12:00', to: '13:00' }]}
  onChange={(event) => setDeparture(event.target.value)}
/>
~~~

Write every time as 24-hour text, such as \`'09:00'\` or \`'17:30'\`. The value you get back is written that
way too, like the browser's own time fields, whichever \`hourFormat\` people see.

To match the \`TextInput\`s and \`SingleSelect\`s around it instead, set \`variant="standard"\`, which shows the
time as plain text. Both are the same height. The field is only as wide as its times need, so set \`width\` if it
should line up with wider fields, such as \`width={320}\`.

### Which times are in the menu

- \`step\` is the number of minutes between them, which is \`15\` unless you change it. Use \`1\` for every minute,
  or \`60\` for every hour.
- \`start\` is the first time, which is \`07:00\` by default. The menu covers a whole day from there, so it ends
  just before 7:00 am.
- \`end\` makes it stop sooner. If it's earlier than \`start\`, the menu goes past midnight.
- \`exclude\` is a list of times to leave out. Each is one time, such as \`'15:00'\`, or a range, such as
  \`{ from: '12:00', to: '13:00' }\`, which leaves out 12:00 but not 13:00.
- \`showExcluded\` shows those dimmed instead, so people can see that they're taken.

A \`value\` or \`defaultValue\` has to be one of the times in the menu. Otherwise, the field looks empty.

Typing a time goes to the next one that matches, such as 2:30 or 2:30 pm. Give it a \`title\`, or an \`accessibleLabel\` if there's no visible text.
Also accepts all native \`<button>\` attributes, such as \`disabled\`. \`className\` and \`style\` go on the box
around it.
`;

const meta = {
  title: 'Components/TimeSelect',
  component: TimeSelect,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { title: 'Departure' },
  argTypes: {
    variant: {
      description: "How the field shows the time: in glowing digits, like `DigitalReadout`, or as plain text, to match `TextInput` and `SingleSelect`",
      control: 'inline-radio',
      options: ['digital', 'standard'],
    },
    step: {
      description: 'Minutes between each time, such as `1`, `30` or `60`',
      control: { type: 'number', min: 1 },
    },
    start: {
      description: "The first time in the menu, as 24-hour text such as `'09:00'`",
      control: 'text',
    },
    end: {
      description: "The last time there can be, such as `'17:00'`. Goes past midnight if it's earlier than `start`. A whole day by default",
      control: 'text',
    },
    exclude: {
      description: "Times to leave out. Each is one time, such as `'12:00'`, or a range, such as `{ from: '12:00', to: '13:00' }`. A range includes `from` but not `to`",
      control: 'object',
    },
    showExcluded: {
      description: "Shows the excluded times dimmed, instead of leaving them out. They still can't be chosen",
      control: 'boolean',
    },
    hourFormat: {
      description: "Shows times as 1:00 pm (`12`) or 13:00 (`24`). Doesn't change the value",
      control: 'inline-radio',
      options: [12, 24],
    },
    value: {
      description: "The chosen time, if your app keeps track of it, as 24-hour text such as `'13:00'`. Update it in `onChange`. Use '' for none",
      control: false,
    },
    defaultValue: {
      description: 'The time it starts with, if the field keeps track of it. None by default',
      control: false,
    },
    placeholder: {
      description: 'Shown until a time is chosen. For `digital`, the field shows `--:--`, and only screen readers get this',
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
      description: "A fixed width in pixels, such as `300` or `'300px'`, or a percentage of the space around it, such as `'50%'`. Just wide enough for its times by default",
      control: 'text',
    },
    prompt: {
      description: 'Shows a > before the time, like a command line. Only on by default for `standard`',
      control: 'boolean',
    },
    required: {
      description: 'Stops a form being sent until a time is chosen',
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
      description: 'Plays a click when the menu opens and a time is chosen, when inside a `SoundProvider`. Turn off to silence just this one',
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
      description: "Runs when a different time is chosen. Its value is `event.target.value`, as 24-hour text such as `'13:00'`",
      action: 'change',
    },
  },
};

export default meta;

/** Every 15 minutes, from 7:00 am for a whole day. */
export const Default = {};

export const Chosen = {
  args: {
    defaultValue: '13:30'
  }
};

/** The same look as `TextInput` and `SingleSelect`. */
export const Standard = {
  args: {
    variant: 'standard',
    defaultValue: '13:30'
  }
};

export const EveryHour = {
  args: {
    step: 60
  }
};

export const EveryMinute = {
  args: {
    step: 1
  }
};

export const OfficeHours = {
  args: {
    step: 30,
    start: '09:00',
    end: '17:00'
  }
};

/** Lunch is a range, and 3:00 pm is a single time. */
export const ExcludedTimes = {
  args: {
    step: 30,
    start: '09:00',
    end: '17:00',
    exclude: [{ from: '12:00', to: '13:00' }, '15:00']
  }
};

/** With `showExcluded`, people can see the times that are taken. */
export const ShowExcluded = {
  args: {
    step: 30,
    start: '09:00',
    end: '17:00',
    exclude: [{ from: '12:00', to: '13:00' }, '15:00'],
    showExcluded: true
  }
};

export const TwentyFourHour = {
  args: {
    hourFormat: 24,
    defaultValue: '13:30'
  }
};

/** It's just wide enough for its times, unless you set a `width`. */
export const Width = {
  args: {
    defaultValue: '13:30',
    width: 320
  }
};

/** The title and instructions can be wider than the field. */
export const WithInstructions = {
  args: {
    title: 'Departure from the station',
    instructions: 'The bay opens at 9:00 am, and closes for lunch.'
  }
};

export const WithError = {
  args: {
    defaultValue: '07:15',
    error: 'The bay is closed then'
  }
};

export const Disabled = {
  args: {
    defaultValue: '13:30',
    disabled: true
  }
};

/**
 * Inside a `SoundProvider`, it clicks when the menu opens and when you choose a time. See
 * [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { TimeSelect } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <TimeSelect title="Departure" />
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
};

const SIZES = ['small', 'medium', 'large'];

/* The TextInputs are there to compare */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } },
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 320px))', alignItems: 'start', gap: 16 }}>
      {SIZES.map((size) => <TextInput key={size} title={`TextInput / ${size}`} size={size} defaultValue="1:30 pm" />)}
      {[
        { label: 'Digital', props: {} },
        { label: 'Empty', props: { defaultValue: undefined } },
        { label: '24 hour', props: { hourFormat: 24 } },
        { label: 'Prompt', props: { prompt: true } },
        { label: 'Error', props: { error: 'The bay is closed then' } },
        { label: 'No blur', props: { blur: false } },
        { label: 'Disabled', props: { disabled: true } },
        { label: 'Widest', props: { defaultValue: '12:45' } },
        { label: 'Standard', props: { variant: 'standard' } },
        { label: 'Standard, widest', props: { variant: 'standard', defaultValue: '12:45', placeholder: '' } },
        { label: 'Standard, 24 hour', props: { variant: 'standard', hourFormat: 24, placeholder: '' } },
        { label: 'Standard, empty', props: { variant: 'standard', defaultValue: undefined } },
      ].flatMap(({ label, props }) =>
        SIZES.map((size) => (
          <TimeSelect key={`${label}-${size}`} title={`${label} / ${size}`} size={size} defaultValue="13:30" {...props} />
        )))}
    </div>
  ),
  play: async ({ canvas }) => {
    const getHeight = (field) => Math.round(field.getBoundingClientRect().height);
    const heights = canvas.getAllByRole('textbox').map(getHeight);
    const fields = canvas.getAllByRole('combobox').map(getHeight);
    await expect(fields).toEqual(fields.map((_, index) => heights[index % 3]));

    // Nothing is cut off, or reaches the arrow
    for (const field of canvas.getAllByRole('combobox')) {
      const text = field.lastElementChild;
      const range = document.createRange();
      range.selectNodeContents(text);
      const arrow = field.nextElementSibling.getBoundingClientRect();
      await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
      await expect(range.getBoundingClientRect().right).toBeLessThan(arrow.left);
      await expect(field.getBoundingClientRect().width).toBeLessThan(230);
    }
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Choosing = {
  tags: ['!dev', '!autodocs'],
  args: {
    exclude: ['14:30'],
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('combobox', { name: 'Departure' });
    await expect(field).toHaveTextContent('Select a time');
    await userEvent.click(field);
    const options = canvas.getAllByRole('option');
    await expect(options[0]).toHaveTextContent('7:00 am');
    await expect(options.at(-1)).toHaveTextContent('6:45 am');
    await expect(canvas.queryByRole('option', { name: '2:30 pm' })).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole('option', { name: '2:15 pm' }));
    await expect(field).toHaveTextContent('2:15 pm');
    await expect(args.onChange.mock.calls[0][0].target.value).toBe('14:15');

    // Typing goes to the next time that matches, even one that starts with the same number twice
    await userEvent.keyboard('11:30{Enter}');
    await expect(field).toHaveTextContent('11:30 pm');
    await userEvent.click(field);
    await userEvent.keyboard('11:30 am{Enter}');
    await expect(field).toHaveTextContent('11:30 am');
  },
};

/* Only a test, so it isn't shown in Storybook */
export const ShownExcludedTest = {
  tags: ['!dev', '!autodocs'],
  args: {
    ...ShowExcluded.args,
    defaultValue: '9:00',
    onChange: fn()
  },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('combobox');
    await expect(field).toHaveTextContent('9:00 am');
    await userEvent.click(field);
    const taken = canvas.getByRole('option', { name: '12:30 pm' });
    await expect(taken).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(taken);
    await expect(args.onChange).not.toHaveBeenCalled();
    await expect(canvas.getByRole('option', { name: '1:00 pm' })).not.toHaveAttribute('aria-disabled');
  },
};
