import { expect, waitFor } from 'storybook/test';
import Planet from './Planet';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A bordered box with a spinning wireframe planet:

~~~jsx
import { Planet } from 'react-futuristic-retro-ui';

<Planet />
<Planet title="Destination" stars scale={0.5} speed={2} />
~~~

- \`speed\` is \`1\` by default, which takes 16 seconds to turn once. \`0\` holds still, and a negative speed
  spins the other way. It eases to a new speed when you change it.
- \`scale\` compares the planet to the box. \`1\` reaches the edges, and more goes past them.
- \`stars\` adds stars behind it.
- \`crosshair\` adds a targeting mark in the center.
- \`grayscale\` shows everything inside the box in gray, while the border keeps the theme color.
- \`flicker\` adds a brightness flicker, like an old monitor.

Add a \`title\` to show a heading in the upper-left corner. Screen readers skip the planet unless it has a
\`title\` or an \`accessibleLabel\`. It fills the width it's given, and is 200 pixels tall unless you set a
height. To remove the border, set \`border={false}\`. It holds still for people who prefer reduced motion.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Planet',
  component: Planet,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  argTypes: {
    title: {
      description: "Heading shown in the upper-left corner. Also names the planet for screen readers, if there's no `accessibleLabel`",
      control: 'text',
    },
    headingLevel: {
      description: "Level of the title's heading, to fit the page's outline. Doesn't change its size",
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    speed: {
      description: 'How fast it spins. 2 is twice as fast, 0 holds still, and less than 0 spins the other way. Eases to a new speed when it changes',
      control: { type: 'range', min: -5, max: 5, step: 0.25 },
    },
    scale: {
      description: 'Size of the planet compared to the box. 1 reaches the edges, and more goes past them',
      control: { type: 'range', min: 0, max: 2, step: 0.05 },
    },
    stars: {
      description: 'Adds stars behind the planet',
      control: 'boolean',
    },
    crosshair: {
      description: 'Adds a targeting mark in the center',
      control: 'boolean',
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
      description: "Describes the planet to screen readers, which otherwise skip it. Isn't shown on screen",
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

/** It pauses while it's off screen. */
export const Default = {
  play: async ({ canvasElement }) => {
    const start = getPicture(canvasElement);
    await waitFor(() => expect(getPicture(canvasElement)).not.toBe(start));
  },
};

export const WithTitle = {
  args: {
    title: 'Destination'
  }
};

/** The stars stay behind the planet. */
export const Stars = {
  args: {
    stars: true
  }
};

export const Crosshair = {
  args: {
    stars: true,
    crosshair: true
  }
};

/** Doesn't flicker for people who prefer reduced motion. */
export const Flicker = {
  args: {
    flicker: true
  }
};

export const Fast = {
  args: {
    speed: 4
  }
};

/** At 0, it's a still picture. People who prefer reduced motion always see this. */
export const Still = {
  args: {
    speed: 0
  }
};

/** `scale` compares the planet to the box. */
export const Small = {
  args: {
    scale: 0.35,
    stars: true
  }
};

/** Above 1, the planet goes past the edges of the box. */
export const Close = {
  args: {
    scale: 1.8,
    stars: true
  }
};

/** Everything inside is gray, but the border keeps the theme color. */
export const Grayscale = {
  args: {
    title: 'Destination',
    stars: true,
    grayscale: true
  }
};

/** Set a height, and a width if you need one, with `style` or `className`. */
export const Square = {
  args: {
    style: { width: 240, height: 240 }
  }
};

/** Without the border, whatever is behind it shows through. */
export const NoBorder = {
  args: {
    border: false
  }
};

/** `accessibleLabel` isn't shown on screen. Add one if the planet means something, rather than being decoration. */
export const AccessibleLabel = {
  args: {
    accessibleLabel: 'Planet LV-426'
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};
