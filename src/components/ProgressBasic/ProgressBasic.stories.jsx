import { useEffect, useState } from 'react';
import { expect } from 'storybook/test';
import blipSound from '../../sounds/files/blip.wav';
import tickSound from '../../sounds/files/tick.wav';
import { withSounds } from '../../sounds/examples/withSounds';
import { withStartButton } from '../../sounds/examples/withStartButton';
import ProgressBasic from './ProgressBasic';

const meta = {
  title: 'Components/ProgressBasic',
  component: ProgressBasic,
  // Number controls without a value here start at 0 instead of the component's default
  args: { title: 'Loading', value: 60, max: 100 },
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
      description: 'Shown before the bar',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    titleWidth: {
      description: "Width of the title including its icon, in pixels or as a CSS length. Set the same width on each one in a stack to line up their bars. Grows to fit a longer title. The title's own width by default",
      control: 'number',
    },
    variant: {
      description: 'Visual style of the bar',
      control: 'select',
      options: ['solid', 'accent', 'squares', 'characters'],
    },
    character: {
      description: 'The single character that fills the bar. Only for the `characters` variant',
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the bar',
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
      <div style={{ maxWidth: 480 }}>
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
    accessibleLabel: 'Loading'
  }
};

export const Accent = {
  args: {
    variant: 'accent'
  }
};

export const Squares = {
  args: {
    variant: 'squares'
  }
};

export const Characters = {
  args: {
    variant: 'characters'
  }
};

/* Set `character` to fill the bar with any single character */
export const CustomCharacter = {
  args: {
    variant: 'characters',
    character: '*'
  }
};

/* The same `titleWidth` on each one lines up their bars. It works with Meter too. */
export const Stacked = {
  args: {
    titleWidth: 150
  },
  parameters: {
    controls: { exclude: ['value', 'max', 'title'] },
    docs: {
      source: {
        code: `import { ProgressBasic } from 'react-futuristic-retro-ui';

<ProgressBasic title="Fuel" value={80} titleWidth={150} />
<ProgressBasic title="Navigation data" value={45} titleWidth={150} />
<ProgressBasic title="Cargo" value={100} titleWidth={150} />`,
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <ProgressBasic {...args} title="Fuel" value={80} />
      <ProgressBasic {...args} title="Navigation data" value={45} />
      <ProgressBasic {...args} title="Cargo" value={100} />
    </div>
  ),
};

const RunningDemo = (args) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value >= 100) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 40 + Math.random() * 160);
    return () => clearTimeout(timer);
  }, [value]);

  return <ProgressBasic {...args} value={value} max={100} />;
};

/* Fills at an uneven pace, as real progress might */
export const Running = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { useEffect, useState } from 'react';
import { ProgressBasic } from 'react-futuristic-retro-ui';

const Loading = () => {
  const [value, setValue] = useState(0);

  // Stands in for real progress, such as the number of files loaded so far
  useEffect(() => {
    if (value >= 100) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return <ProgressBasic title="Loading" value={value} max={100} />;
};`,
      },
    },
  },
  render: (args) => <RunningDemo {...args} />,
};

/**
 * Inside a `SoundProvider`, it ticks as the percentage goes up, and clacks like a relay when it reaches
 * 100%. See [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { ProgressBasic } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <ProgressBasic title="Loading" value={loaded} max={total} />
</SoundProvider>`,
      },
    },
  },
  decorators: [withStartButton, withSounds({ volume: 0.3 })],
};

/**
 * Pass the URLs of your own audio files as `progress` and `complete`. Set either to `null` to
 * turn it off, such as to only hear when it's done. This example beeps as it goes, and ticks when it's done.
 */
export const WithCustomSounds = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { ProgressBasic } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import progressSound from './progress.wav';
import completeSound from './complete.wav';

<SoundProvider sounds={{ progress: progressSound, complete: completeSound }}>
  <ProgressBasic title="Loading" value={loaded} max={total} />
</SoundProvider>`,
      },
    },
  },
  decorators: [
    withStartButton,
    withSounds({ sounds: { progress: blipSound, complete: tickSound } }),
  ],
};

/* Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
];

/* The button runs them all together. Variants come from the options in argTypes, so new ones appear automatically. */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  decorators: [withStartButton],
  render: ({ value, max }) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {meta.argTypes.variant.options.flatMap((variant) =>
        states.map(({ label, props }) => (
          <ProgressBasic
            key={`${variant}-${label}`}
            title={`${variant}, ${label}`}
            variant={variant}
            value={value}
            max={max}
            {...props}
          />
        ))
      )}
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Percentages = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <ProgressBasic title="Nearly done" value={99.9} />
      <ProgressBasic title="Past the end" value={150} />
      <ProgressBasic title="Below zero" value={-5} />
      <ProgressBasic title="Own scale" value={3} max={12} />
      <ProgressBasic title="Nothing to do" value={5} max={0} />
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
