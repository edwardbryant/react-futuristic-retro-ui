import { useEffect, useState } from 'react';
import { expect } from 'storybook/test';
import blipSound from '../../sounds/files/blip.wav';
import tickSound from '../../sounds/files/tick.wav';
import { withSounds } from '../../sounds/examples/withSounds';
import { withStartButton } from '../../sounds/examples/withStartButton';
import ProgressModules from './ProgressModules';

const meta = {
  title: 'Components/ProgressModules',
  component: ProgressModules,
  // Number controls without a value here start at 0 instead of the component's default
  args: { title: 'Modules', value: 60, max: 100, columns: 32, rows: 4 },
  argTypes: {
    value: {
      description: 'Progress so far, from 0 to max',
      control: { type: 'range', min: 0, max: 100 },
    },
    max: {
      description: 'The value that counts as complete',
      control: 'number',
    },
    title: {
      description: 'Shown above the squares',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    columns: {
      description: 'Number of squares across. They grow to fill the width',
      control: { type: 'number', min: 1 },
    },
    rows: {
      description: 'Number of squares down',
      control: { type: 'number', min: 1 },
    },
    blink: {
      description: 'Makes some of the full squares brighten now and then',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the squares',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the progress bar, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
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
    accessibleLabel: 'Fuel cells'
  }
};

export const Empty = {
  args: {
    value: 0
  }
};

export const Complete = {
  args: {
    value: 100
  }
};

export const CustomGrid = {
  args: {
    title: 'Fuel cells',
    columns: 16,
    rows: 2
  }
};

const RunningDemo = (args) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value >= 128) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 60 + Math.random() * 200);
    return () => clearTimeout(timer);
  }, [value]);

  return <ProgressModules {...args} value={value} max={128} />;
};

/* Fills one square at a time at an uneven pace, as real progress might */
export const Running = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { useEffect, useState } from 'react';
import { ProgressModules } from 'react-futuristic-retro-ui';

const Loading = () => {
  const [value, setValue] = useState(0);

  // Stands in for real progress, such as the number of files loaded so far
  useEffect(() => {
    if (value >= 100) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return <ProgressModules title="Modules" value={value} max={100} />;
};`,
      },
    },
  },
  render: (args) => <RunningDemo {...args} />,
};

/**
 * Inside a `SoundProvider`, it rattles like an old disk drive as squares fill in, and seals
 * like an airlock when it reaches 100%. See [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { ProgressModules } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <ProgressModules title="Modules" value={loaded} max={total} />
</SoundProvider>`,
      },
    },
  },
  decorators: [withStartButton, withSounds({ volume: 0.3 })],
};

/**
 * Pass the URLs of your own audio files as `progress` and `complete`. Set either to `null` to
 * turn it off, such as to only hear when it's done.
 */
export const WithCustomSounds = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { ProgressModules } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import progressSound from './progress.wav';
import completeSound from './complete.wav';

<SoundProvider sounds={{ progress: progressSound, complete: completeSound }}>
  <ProgressModules title="Modules" value={loaded} max={total} />
</SoundProvider>`,
      },
    },
  },
  decorators: [
    withStartButton,
    withSounds({ sounds: { progress: tickSound, complete: blipSound } }),
  ],
};

/* Add an entry here for each new on/off prop. The last one shows a custom grid size. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'No blink', props: { blink: false } },
  { label: '16 columns, 2 rows', props: { columns: 16, rows: 2 } },
];

/* The button runs them all together */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  decorators: [withStartButton],
  render: ({ value, max }) => (
    <div style={{ display: 'grid', gap: 24 }}>
      {states.map(({ label, props }) => (
        <ProgressModules key={label} title={label} value={value} max={max} {...props} />
      ))}
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Percentages = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <ProgressModules title="Nearly done" value={99.9} />
      <ProgressModules title="Past the end" value={150} />
      <ProgressModules title="Below zero" value={-5} />
      <ProgressModules title="Own scale" value={3} max={12} />
      <ProgressModules title="Nothing to do" value={5} max={0} />
    </>
  ),
  play: async ({ canvas }) => {
    const percentages = [
      ['Nearly done', '99'],
      ['Past the end', '100'],
      ['Below zero', '0'],
      ['Own scale', '25'],
      ['Nothing to do', '0'],
    ];
    for (const [name, percent] of percentages) {
      const bar = canvas.getByRole('progressbar', { name });
      await expect(bar).toHaveAttribute('aria-valuenow', percent);
      await expect(bar).toHaveTextContent(`${percent}%`);
    }
  },
};
