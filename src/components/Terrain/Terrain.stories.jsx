import { useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import Button from '../Button/Button';
import Terrain from './Terrain';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A bordered box with an endless flight over wireframe hills:

~~~jsx
import { Terrain } from 'react-futuristic-retro-ui';

<Terrain />
<Terrain speed={2} hills={0.8} style={{ height: 300 }} />
~~~

- \`speed\` is \`1\` by default. \`2\` is twice as fast, and \`0\` holds still. It eases to a new speed when you
  change it.
- \`hills\` sets their height, from \`0\` (flat) to \`1\`.
- \`stars\` adds a starry sky behind the hills.
- \`crosshair\` adds a targeting mark in the center.
- \`rangeFinder\` adds a scale of short lines down the right side, like a cockpit display.
- \`reading\` points to a value on that scale, from \`0\` (the bottom) to \`1\` (the top). To show text beside
  it, use \`{ value: 0.62, label: '1,240 m' }\`.
- \`grayscale\` shows everything inside the box in gray, while the border keeps the theme color.
- \`flicker\` adds a brightness flicker, like an old monitor.

Add a \`title\` to show a heading in the upper-left corner. Screen readers skip the terrain unless it
has a \`title\` or an \`accessibleLabel\`. It fills the width it's given, and is 200 pixels tall unless you
set a height. To remove the border, set \`border={false}\`. It holds still for
people who prefer reduced motion.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Terrain',
  component: Terrain,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  argTypes: {
    title: {
      description: "Heading shown in the upper-left corner. Also names the terrain for screen readers, if there's no `accessibleLabel`",
      control: 'text',
    },
    headingLevel: {
      description: 'Level of the title\'s heading, to fit the page\'s outline. Doesn\'t change its size',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    speed: {
      description: 'How fast it flies. 2 is twice as fast, and 0 holds still. Eases to a new speed when it changes',
      control: { type: 'range', min: 0, max: 5, step: 0.25 },
    },
    hills: {
      description: 'Height of the hills, from 0 (flat) to 1',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    stars: {
      description: 'Adds stars to the sky, behind the hills',
      control: 'boolean',
    },
    crosshair: {
      description: 'Adds a targeting mark in the center',
      control: 'boolean',
    },
    rangeFinder: {
      description: 'Adds a scale of short lines down the right side, like a cockpit display',
      control: 'boolean',
    },
    reading: {
      description: 'Points to a value on the range finder, from 0 (bottom) to 1 (top), and shows the range finder too. A number, or `{ value, label }`. `label` is shown beside it, but not read by screen readers',
      control: 'object',
    },
    grayscale: {
      description: 'Shows everything inside the box in grayscale. The border keeps the theme color',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a brightness flicker, like an old monitor',
      control: 'boolean',
    },
    accessibleLabel: {
      description: "Describes the terrain to screen readers, which otherwise skip it. Isn't shown on screen",
      control: 'text',
    },
    border: {
      description: 'Puts it in a dark box with a border. Set to false to show whatever is behind it',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the lines and border',
      control: 'boolean',
    },
    id: {
      description: 'Id of the box, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 600 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

const getPicture = (canvasElement) => canvasElement.querySelector('canvas').toDataURL();

/** The flight never ends or repeats. It pauses while it's off screen. */
export const Default = {
  play: async ({ canvasElement }) => {
    const start = getPicture(canvasElement);
    await waitFor(() => expect(getPicture(canvasElement)).not.toBe(start));
  },
};

export const WithTitle = {
  args: {
    title: 'Forward camera'
  }
};

/** Adds a scale of short lines down the right side. It's only for decoration. */
export const RangeFinder = {
  args: {
    title: 'Forward camera',
    rangeFinder: true
  }
};

/**
 * `reading` points to a value from 0 to 1 on the range finder. Its `label` isn't read by screen
 * readers, so if it matters, put it in the terrain's `accessibleLabel` too.
 */
export const Reading = {
  args: {
    title: 'Forward camera',
    reading: { value: 0.62, label: '1,240 m' },
    accessibleLabel: 'Forward camera, altitude 1,240 meters'
  }
};

/** The stars stay behind the hills. */
export const Stars = {
  args: {
    stars: true
  }
};

export const Crosshair = {
  args: {
    crosshair: true
  }
};

/** Everything inside is gray, but the border keeps the theme color. */
export const Grayscale = {
  args: {
    title: 'Forward camera',
    stars: true,
    crosshair: true,
    rangeFinder: true,
    grayscale: true
  }
};

/** Doesn't flicker for people who prefer reduced motion. */
export const Flicker = {
  args: {
    flicker: true
  }
};

/** Everything at once, for a cockpit. */
export const Cockpit = {
  args: {
    title: 'Forward camera',
    stars: true,
    crosshair: true,
    reading: { value: 0.62, label: '1,240 m' },
    flicker: true,
    accessibleLabel: 'Forward camera, altitude 1,240 meters',
    style: { height: 300 }
  }
};

const SpeedDemo = (args) => {
  const [speed, setSpeed] = useState(1);

  return (
    <>
      <Terrain {...args} speed={speed} />
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <Button onClick={() => setSpeed(0)}>Stop</Button>
        <Button onClick={() => setSpeed(1)}>Cruise</Button>
        <Button onClick={() => setSpeed(5)}>Full speed</Button>
      </div>
    </>
  );
};

/** It eases to a new `speed`, rather than jumping. */
export const ChangingSpeed = {
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, Terrain } from 'react-futuristic-retro-ui';

const Flight = () => {
  const [speed, setSpeed] = useState(1);

  return (
    <>
      <Terrain speed={speed} />
      <Button onClick={() => setSpeed(0)}>Stop</Button>
      <Button onClick={() => setSpeed(1)}>Cruise</Button>
      <Button onClick={() => setSpeed(5)}>Full speed</Button>
    </>
  );
};`,
      },
    },
  },
  render: (args) => <SpeedDemo {...args} />,
};

export const Fast = {
  args: {
    speed: 3
  }
};

/** At 0, it's a still picture. People who prefer reduced motion always see this. */
export const Still = {
  args: {
    speed: 0
  }
};

export const HighHills = {
  args: {
    hills: 1
  }
};

export const Flat = {
  args: {
    hills: 0
  }
};

/** Set a height, and a width if you need one, with `style` or `className`. */
export const Size = {
  args: {
    style: { width: 240, height: 240 }
  }
};

/**
 * `accessibleLabel` isn't shown on screen. Screen readers read it aloud, so add one if the terrain means
 * something, rather than being decoration. To show text, use `title`.
 */
export const AccessibleLabel = {
  args: {
    accessibleLabel: 'View from the lander'
  }
};

/** Without the border, whatever is behind it shows through. */
export const NoBorder = {
  args: {
    title: 'Forward camera',
    border: false
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};

/* Only a test, so it isn't shown in Storybook. Its clicks would make sounds each time the story opened. */
export const StoppingAndStarting = {
  tags: ['!dev', '!autodocs'],
  render: ChangingSpeed.render,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const isMoving = async () => {
      const start = getPicture(canvasElement);
      await new Promise((resolve) => { setTimeout(resolve, 100); });
      return getPicture(canvasElement) !== start;
    };

    // It has to start again after coming to a complete stop
    await userEvent.click(canvas.getByRole('button', { name: 'Stop' }));
    await waitFor(async () => expect(await isMoving()).toBe(false), { timeout: 6000 });
    await userEvent.click(canvas.getByRole('button', { name: 'Cruise' }));
    await waitFor(async () => expect(await isMoving()).toBe(true));
  },
};
