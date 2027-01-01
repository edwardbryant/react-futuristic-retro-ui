import { useEffect, useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import Radar from './Radar';

const SHIPS = [
  { angle: 40, distance: 0.7 },
  { angle: 155, distance: 0.45 },
  { angle: 250, distance: 0.85 },
];

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A round radar screen in a patterned border. A line sweeps around it, and lights up each blip as it
passes:

~~~jsx
import { Radar } from 'react-futuristic-retro-ui';

<Radar
  title="Sector 7"
  accessibleLabel="Radar: 2 ships nearby"
  blips={[
    { angle: 40, distance: 0.7, label: 'Sulaco' },
    { angle: 250, distance: 0.85 },
  ]}
/>
~~~

- \`angle\` is in degrees clockwise from the top, and \`distance\` is from \`0\` (the center) to \`1\` (the edge).
- To move the blips, pass new ones. The sweep carries on as they change.
- \`width\` sets how wide and tall it is, which is \`240\` pixels unless you change it.
- \`speed\` is \`1\` by default, which takes 4 seconds to sweep around once. \`0\` holds still, and a negative
  speed goes the other way.
- Inside a [\`SoundProvider\`](?path=/docs/components-soundprovider--docs), it pings each time it sweeps around. Set \`sound={false}\` to stop that.

Screen readers can't see the blips or their labels, so say what it has found in the \`accessibleLabel\`.

\`flicker\` adds a brightness flicker, and \`grayscale\` shows everything inside the border in gray. For people
who prefer reduced motion, the line holds still and every blip stays lit.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Radar',
  component: Radar,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    blips: SHIPS,
    accessibleLabel: 'Radar: 3 ships nearby',
  },
  argTypes: {
    blips: {
      description: 'What it has found. `angle` is in degrees clockwise from the top, and `distance` is from 0 (the center) to 1 (the edge). `label` is shown beside the blip, but not read by screen readers',
      control: 'object',
    },
    title: {
      description: "Heading shown under the radar. Also names the radar for screen readers, if there's no `accessibleLabel`",
      control: 'text',
    },
    headingLevel: {
      description: "Level of the title's heading, to fit the page's outline. Doesn't change its size",
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    width: {
      description: 'How wide and tall the radar is, in pixels or as a CSS length. 240 pixels by default, and never wider than the space around it',
      control: 'number',
    },
    speed: {
      description: 'How fast it sweeps. 2 is twice as fast, 0 holds still, and less than 0 goes the other way. Eases to a new speed when it changes',
      control: { type: 'range', min: -3, max: 3, step: 0.25 },
    },
    grayscale: {
      description: 'Shows everything inside the border in grayscale. The border and title keep the theme color',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a brightness flicker, like an old monitor',
      control: 'boolean',
    },
    accessibleLabel: {
      description: "Describes the radar to screen readers, which otherwise skip it. Isn't shown on screen. Say what it has found, such as 'Radar: 3 ships nearby'",
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the lines',
      control: 'boolean',
    },
    sound: {
      description: 'Plays a ping each time the line sweeps around, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the radar, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

const getPicture = (canvasElement) => canvasElement.querySelector('canvas').toDataURL();

/** It pauses while it's off screen. */
export const Default = {
  play: async ({ canvasElement }) => {
    const start = getPicture(canvasElement);
    await waitFor(() => expect(getPicture(canvasElement)).not.toBe(start));
  },
};

export const WithTitle = {
  args: {
    title: 'Sector 7',
  },
};

/** Labels go on the side nearer the center, so they stay on the screen. */
export const WithLabels = {
  args: {
    width: 360,
    blips: [
      { angle: 40, distance: 0.7, label: 'Sulaco' },
      { angle: 155, distance: 0.45, label: 'Unknown' },
      { angle: 250, distance: 0.85, label: 'Narcissus' },
    ],
  },
};

/** With no blips, it's only for decoration. Screen readers skip it if it has no name. */
export const Empty = {
  args: {
    blips: [],
    accessibleLabel: undefined,
  },
};

export const Fast = {
  args: {
    speed: 2,
  },
};

/** Less than 0 sweeps the other way. */
export const Backward = {
  args: {
    speed: -1,
  },
};

/** When it holds still, every blip stays lit. People who prefer reduced motion always see this. */
export const Still = {
  args: {
    speed: 0,
  },
};

const ApproachingDemo = (args) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((current) => (current + 1) % 60), 250);
    return () => clearInterval(timer);
  }, []);

  const distance = 1 - step / 60;
  const range = Math.round(distance * 90);
  return <Radar {...args} blips={[{ angle: 30 + step / 2, distance, label: `${range} m` }]} />;
};

/** Pass new `blips` to move them. The sweep carries on as they change. */
export const Approaching = {
  args: {
    title: 'Motion tracker',
    accessibleLabel: 'Motion tracker: something is getting closer',
    width: 300,
  },
  parameters: {
    controls: { exclude: ['blips'] },
    docs: {
      source: {
        code: `import { Radar } from 'react-futuristic-retro-ui';

<Radar
  title="Motion tracker"
  accessibleLabel={\`Something is \${range} meters away\`}
  blips={[{ angle: 30, distance: range / 90, label: \`\${range} m\` }]}
/>`,
      },
    },
  },
  render: (args) => <ApproachingDemo {...args} />,
};

/** Doesn't flicker for people who prefer reduced motion. */
export const Flicker = {
  args: {
    flicker: true,
  },
};

/** Everything inside is gray, but the border and title keep the theme color. */
export const Grayscale = {
  args: {
    title: 'Sector 7',
    grayscale: true,
  },
};

export const Small = {
  args: {
    width: 120,
  },
};

export const WithoutBlur = {
  args: {
    blur: false,
  },
};

/**
 * Inside a `SoundProvider`, it pings each time the line gets back to the top. Browsers block sound until
 * you click or press a key on the page. Use your own sound by passing it as `ping`, or `null` to turn it
 * off. See [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { Radar } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <Radar accessibleLabel="Radar: 1 ship nearby" blips={[{ angle: 40, distance: 0.7 }]} />
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
};

/* Only a test, so it isn't shown in Storybook */
export const ChangingWhileStill = {
  tags: ['!dev', '!autodocs'],
  args: {
    speed: 0,
  },
  render: function Render(args) {
    const [blips, setBlips] = useState(SHIPS);
    return (
      <>
        <Radar {...args} blips={blips} />
        <button type="button" onClick={() => setBlips([{ angle: 90, distance: 0.5 }])}>Scan</button>
      </>
    );
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('img', { name: 'Radar: 3 ships nearby' })).toBeVisible();
    const blank = document.createElement('canvas').toDataURL();
    await waitFor(() => expect(getPicture(canvasElement)).not.toBe(blank));
    const start = getPicture(canvasElement);
    canvas.getByRole('button').click();
    await waitFor(() => expect(getPicture(canvasElement)).not.toBe(start));
  },
};
