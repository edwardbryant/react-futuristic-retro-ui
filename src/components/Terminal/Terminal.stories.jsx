import { useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import blipSound from '../../sounds/files/blip.wav';
import { withSounds } from '../../sounds/examples/withSounds';
import { Button } from '../Button';
import { Panel } from '../Panel';
import Terminal from './Terminal';

const WELCOME = [
  'System online. Welcome aboard.',
  'Checking life support, power and navigation.',
  'All systems are stable. Sensor feeds are coming online now.',
  'Ready for your first command.',
];

const DIAGNOSTICS = [
  'run diagnostics',
  { type: 'response', text: 'Life support ........ OK' },
  { type: 'response', text: 'Fusion core ......... OK' },
  { type: 'response', text: 'Long-range antenna .. NO SIGNAL', pause: 1500 },
  'realign antenna',
  { type: 'response', text: 'Realigning. Estimated time: 4 minutes.' },
];

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Shows output one line at a time, like an old computer terminal, and plays a [sound](?path=/docs/sounds-soundprovider--docs)
for each. Add to the end of
\`lines\` to show more. For a command line, pass \`onCommand\`, and add the command and your app's
response to \`lines\`:

~~~jsx
import { useState } from 'react';
import { Terminal } from 'react-futuristic-retro-ui';

const ShipComputer = () => {
  const [lines, setLines] = useState(['Welcome aboard.', 'All systems are stable.']);

  const handleCommand = (command) => {
    setLines([
      ...lines,
      { type: 'command', text: command },
      { type: 'response', text: \`Unknown command: \${command}\` },
    ]);
  };

  return <Terminal lines={lines} onCommand={handleCommand} style={{ height: 240 }} />;
};
~~~

- A plain string is typed out after a \`>\`, a character at a time.
- \`response\` lines are dimmer, and each appears whole.
- \`command\` lines appear right away, as the user has already typed them.

In the command line, the up and down arrow keys bring back earlier commands. Clicking
anywhere in the terminal puts the cursor there.

To keep only the latest lines of a long log, give each line a unique \`id\`. Without them, removing old
lines makes \`Terminal\` show the rest again:

~~~jsx
setLines((current) => [...current, { id: nextId, text }].slice(-200));
~~~

It grows to fit its lines unless you set a height, as in the first example. Then it scrolls to follow the newest one.
\`lineDelay\` and \`typeDelay\` set the speed in milliseconds, and \`instant\` shows everything at once.
For people who prefer reduced motion, lines still appear one at a time, but aren't typed out.

It has no border, so put it in a \`Panel\` for one. Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Terminal',
  component: Terminal,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  // Number controls without a value here start at 0 instead of the component's default
  args: { lines: WELCOME, lineDelay: 700, typeDelay: 38 },
  argTypes: {
    lines: {
      description: "The output, as strings or `{ text, type, pause, id }`. Add to the end to show more, or pass an empty array to clear it. A `'message'`, like a plain string, is typed out after a >. A `'response'` is dimmer and appears whole. A `'command'` is one the user entered, so it appears right away. `pause` replaces `lineDelay` for that line. Give each a unique `id` if you remove old lines from the start, so the rest aren't shown again",
      control: 'object',
    },
    onCommand: {
      description: "Called with the text when the user enters a command. Without it, there's no command line. The up and down arrow keys bring back earlier commands. Commands aren't shown in the output unless you add them to `lines`",
      control: false,
    },
    // Not logged in the Actions panel, as an action would show up in the Docs code examples
    onDone: {
      description: 'Called when every line has been shown, and again after any you add',
      control: false,
    },
    lineDelay: {
      description: 'Wait before each line, in milliseconds',
      control: { type: 'number', min: 0, step: 50 },
    },
    typeDelay: {
      description: 'Wait between the characters of a message, in milliseconds',
      control: { type: 'number', min: 0 },
    },
    instant: {
      description: 'Shows every line at once, with no typing or sounds. Can be turned on partway, such as for a skip button',
      control: 'boolean',
    },
    accessibleLabel: {
      description: 'Names the output for screen readers',
      control: 'text',
    },
    accessibleCommandLabel: {
      description: 'Names the command line for screen readers',
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the text and cursor',
      control: 'boolean',
    },
    sound: {
      description: 'Plays a sound as each line appears, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the terminal, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Default = {};

/* Responses are dimmer, have no prompt and appear whole. The third one has a longer `pause`. */
export const Responses = {
  args: {
    lines: DIAGNOSTICS
  }
};

export const Instant = {
  args: {
    lines: DIAGNOSTICS,
    instant: true
  }
};

const REPLIES = {
  help: ['Commands: help, status, clear'],
  status: ['Oxygen at 98%.', 'All decks pressurized.'],
};

const CommandLineDemo = (args) => {
  const [lines, setLines] = useState(args.lines);

  const handleCommand = (command) => {
    if (command === 'clear') {
      setLines([]);
      return;
    }
    const replies = REPLIES[command] ?? [`Unknown command: ${command}`];
    setLines((current) => [
      ...current,
      { type: 'command', text: command },
      ...replies.map((text) => ({ type: 'response', text })),
    ]);
  };

  return (
    <Panel title="Ship's computer">
      <Terminal {...args} lines={lines} onCommand={handleCommand} style={{ height: 200 }} />
    </Panel>
  );
};

/**
 * Pass `onCommand` to add a command line. Your app decides what each command does, and adds the
 * command and any response to `lines`. The up and down arrow keys bring back earlier commands. Here it's in a `Panel`, with a set height so it scrolls.
 */
export const CommandLine = {
  parameters: {
    controls: { exclude: ['lines'] },
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Panel, Terminal } from 'react-futuristic-retro-ui';

const REPLIES = {
  help: ['Commands: help, status, clear'],
  status: ['Oxygen at 98%.', 'All decks pressurized.'],
};

const ShipComputer = () => {
  const [lines, setLines] = useState(['Type help for a list of commands.']);

  const handleCommand = (command) => {
    if (command === 'clear') {
      setLines([]);
      return;
    }
    const replies = REPLIES[command] ?? [\`Unknown command: \${command}\`];
    setLines((current) => [
      ...current,
      { type: 'command', text: command },
      ...replies.map((text) => ({ type: 'response', text })),
    ]);
  };

  return (
    <Panel title="Ship's computer">
      <Terminal lines={lines} onCommand={handleCommand} style={{ height: 200 }} />
    </Panel>
  );
};`,
      },
    },
  },
  args: {
    lines: ['Type help for a list of commands.']
  },
  render: (args) => <CommandLineDemo {...args} />,
};

const StartDemo = (args) => {
  const [lines, setLines] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleStart = () => {
    setLines(args.lines);
    setIsRunning(true);
  };

  // Clears it when done, ready to start again
  const handleClick = () => (lines.length > 0 ? setLines([]) : handleStart());

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 24 }}>
      <Button disabled={isRunning} onClick={handleClick}>{lines.length > 0 ? 'Clear' : 'Start'}</Button>
      <Terminal {...args} lines={lines} onDone={() => setIsRunning(false)} />
    </div>
  );
};

/**
 * Inside a `SoundProvider`, each line starts with a burst of clicks, like a computer reading from
 * a disk. See [SoundProvider](?path=/docs/sounds-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { Terminal } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <Terminal lines={lines} />
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
  render: (args) => <StartDemo {...args} />,
};

/** Pass the URL of your own audio file as `line`, or set it to `null` to turn it off. */
export const WithCustomSound = {
  parameters: {
    docs: {
      source: {
        code: `import { Terminal } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import lineSound from './line.wav';

<SoundProvider sounds={{ line: lineSound }}>
  <Terminal lines={lines} />
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ sounds: { line: blipSound } })],
  render: (args) => <StartDemo {...args} />,
};

/* Add an entry here for each new on/off prop */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'Command line', props: { onCommand: () => {} } },
];

export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {states.map(({ label, props }) => (
        <Panel key={label} title={label}>
          <Terminal accessibleLabel={label} lines={DIAGNOSTICS} instant {...props} />
        </Panel>
      ))}
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const CommandHistory = {
  tags: ['!dev', '!autodocs'],
  args: {
    lines: [],
    onCommand: fn()
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Command' });
    // Leaves out the spaces around a command, and does nothing without one
    await userEvent.type(input, ' help {Enter}status{Enter}status{Enter}   {Enter}');
    await expect(args.onCommand.mock.calls).toEqual([['help'], ['status'], ['status']]);

    await userEvent.clear(input);
    await userEvent.type(input, 'dra');
    const steps = [
      ['{ArrowUp}', 'status'],
      // The same command twice in a row is only remembered once
      ['{ArrowUp}', 'help'],
      ['{ArrowUp}', 'help'],
      ['{ArrowDown}', 'status'],
      ['{ArrowDown}', 'dra'],
      ['{ArrowDown}', 'dra'],
      ['{Shift>}{ArrowUp}{/Shift}', 'dra'],
    ];
    for (const [key, text] of steps) {
      await userEvent.keyboard(key);
      await expect(input).toHaveValue(text);
    }
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Done = {
  tags: ['!dev', '!autodocs'],
  args: {
    lines: ['Docked.', { type: 'response', text: 'Airlock sealed.' }],
    lineDelay: 20,
    typeDelay: 5,
    onDone: fn()
  },
  play: async ({ args, canvas }) => {
    const log = canvas.getByRole('log');
    await waitFor(() => expect(args.onDone).toHaveBeenCalled());
    await expect(log).toHaveTextContent('Docked.');
    await expect(log).toHaveTextContent('Airlock sealed.');
    await expect(args.onDone).toHaveBeenCalledOnce();
  },
};
