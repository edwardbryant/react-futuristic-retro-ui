import { useEffect, useState } from 'react';
import { expect } from 'storybook/test';
import blipSound from '../../sounds/files/blip.wav';
import tickSound from '../../sounds/files/tick.wav';
import { withSounds } from '../../sounds/examples/withSounds';
import { withStartButton } from '../../sounds/examples/withStartButton';
import ProgressTravel from './ProgressTravel';

const meta = {
  title: 'Components/ProgressTravel',
  component: ProgressTravel,
  // Number controls without a value here start at 0 instead of the component's default
  args: {
    value: 45,
    max: 100,
    steps: 40,
    name: 'Mastodon',
    origin: 'Earth',
    destination: 'Astraea-IV'
  },
  argTypes: {
    value: {
      description: 'Progress so far, from 0 to max',
      control: { type: 'range', min: 0, max: 100 },
    },
    max: {
      description: 'The value that counts as complete, when the ship arrives',
      control: 'number',
    },
    name: {
      description: "The ship's name, shown above it",
      control: 'text',
    },
    origin: {
      description: 'Where the ship set out from, shown on the left',
      control: 'text',
    },
    destination: {
      description: 'Where the ship is going, shown on the right',
      control: 'text',
    },
    steps: {
      description: 'Number of dots between the planets',
      control: { type: 'number', min: 2 },
    },
    waypoints: {
      description: "Places along the way, each marked by a line. `after` is the dot it comes after, counting from 1. Names that don't fit are hidden, leaving the line",
      control: 'object',
    },
    stars: {
      description: 'Shows dim stars drifting past behind the ship',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the ship, planets and dots',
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
};

export default meta;

export const Default = {};

export const SettingOut = {
  args: {
    value: 0
  }
};

export const Arrived = {
  args: {
    value: 100
  }
};

export const Waypoints = {
  args: {
    waypoints: [
      { name: 'Burns-Dalton Wormhole', after: 12 },
      { name: 'Relay 9', after: 28 },
    ]
  }
};

/* Names that would overlap are hidden, but their lines stay. They come back when there's room. */
export const NarrowWaypoints = {
  args: Waypoints.args,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
};

const RunningDemo = (args) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value >= 100) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 40 + Math.random() * 160);
    return () => clearTimeout(timer);
  }, [value]);

  return <ProgressTravel {...args} value={value} max={100} />;
};

/* Travels at an uneven pace, as real progress might */
export const Running = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { useEffect, useState } from 'react';
import { ProgressTravel } from 'react-futuristic-retro-ui';

const Loading = () => {
  const [value, setValue] = useState(0);

  // Stands in for real progress, such as the number of files loaded so far
  useEffect(() => {
    if (value >= 100) return undefined;
    const timer = setTimeout(() => setValue(value + 1), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <ProgressTravel
      name="Mastodon"
      origin="Earth"
      destination="Astraea-IV"
      value={value}
      max={100}
    />
  );
};`,
      },
    },
  },
  render: (args) => <RunningDemo {...args} />,
};

/**
 * Inside a `SoundProvider`, it ticks as the ship reaches each dot, and its motor winds
 * down when it arrives. See [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    controls: { exclude: ['value', 'max'] },
    docs: {
      source: {
        code: `import { ProgressTravel } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <ProgressTravel
    name="Mastodon"
    origin="Earth"
    destination="Astraea-IV"
    value={loaded}
    max={total}
  />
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
        code: `import { ProgressTravel } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import progressSound from './progress.wav';
import completeSound from './complete.wav';

<SoundProvider sounds={{ progress: progressSound, complete: completeSound }}>
  <ProgressTravel
    name="Mastodon"
    origin="Earth"
    destination="Astraea-IV"
    value={loaded}
    max={total}
  />
</SoundProvider>`,
      },
    },
  },
  decorators: [
    withStartButton,
    withSounds({ sounds: { progress: blipSound, complete: tickSound } }),
  ],
};

/* Add an entry here for each new on/off prop. The last two show waypoints and a custom number of dots. */
const states = [
  { name: 'Default', props: {} },
  { name: 'No blur', props: { blur: false } },
  { name: 'No stars', props: { stars: false } },
  { name: 'Waypoint', props: { waypoints: [{ name: 'Wormhole', after: 15 }] } },
  { name: '12 steps', props: { steps: 12 } },
];

/* The button runs them all together */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  decorators: [withStartButton],
  render: ({ value, max, origin, destination }) => (
    <div style={{ display: 'grid', gap: 24 }}>
      {states.map(({ name, props }) => (
        <ProgressTravel
          key={name}
          name={name}
          origin={origin}
          destination={destination}
          value={value}
          max={max}
          {...props}
        />
      ))}
    </div>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Positions = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <ProgressTravel name="Leaving" value={0} steps={5} />
      <ProgressTravel name="Halfway" value={6} max={12} steps={5} />
      <ProgressTravel name="Nearly there" value={99.9} steps={5} />
      <ProgressTravel name="Past the end" value={150} steps={5} />
      <ProgressTravel name="Below zero" value={-5} steps={5} />
      <ProgressTravel name="Nowhere to go" value={5} max={0} steps={5} />
      <ProgressTravel name="Too few steps" value={100} steps={0} />
    </>
  ),
  play: async ({ canvas }) => {
    // How many dots are behind the ship, and ahead of it
    const positions = [
      ['Leaving', '0', 0, 4],
      ['Halfway', '50', 2, 2],
      ['Nearly there', '99', 3, 1],
      ['Past the end', '100', 4, 0],
      ['Below zero', '0', 0, 4],
      ['Nowhere to go', '0', 0, 4],
      ['Too few steps', '100', 1, 0],
    ];
    for (const [name, percent, behind, ahead] of positions) {
      const bar = canvas.getByRole('progressbar', { name: `${name}, Origin to Destination` });
      const passed = bar.querySelectorAll('.fr-ProgressTravel__dot--passed').length;
      await expect(bar).toHaveAttribute('aria-valuenow', percent);
      await expect(passed).toBe(behind);
      await expect(bar.querySelectorAll('.fr-ProgressTravel__dot')).toHaveLength(behind + ahead);
      await expect(bar.classList.contains('fr-ProgressTravel--arrived')).toBe(ahead === 0);
    }
  },
};
