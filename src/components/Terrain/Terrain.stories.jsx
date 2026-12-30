import { expect, waitFor } from 'storybook/test';
import Terrain from './Terrain';

const meta = {
  title: 'Components/Terrain',
  component: Terrain,
  argTypes: {
    title: {
      description: 'Heading shown in the upper-left corner. Also names the terrain for screen readers, if there\'s no `label`',
      control: 'text',
    },
    headingLevel: {
      description: 'Level of the title\'s heading, to fit the page\'s outline. Doesn\'t change its size',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    speed: {
      description: 'How fast it flies. 2 is twice as fast, and 0 holds still',
      control: { type: 'range', min: 0, max: 5, step: 0.25 },
    },
    hills: {
      description: 'Height of the hills, from 0 (flat) to 1',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    rangeFinder: {
      description: 'Adds a scale of short lines down the right side, like a cockpit display',
      control: 'boolean',
    },
    label: {
      description: 'Describes the terrain to screen readers, which otherwise skip it. Isn\'t shown on screen',
      control: 'text',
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
 * `label` isn't shown on screen. Screen readers read it aloud, so add one if the terrain means
 * something, rather than being decoration. To show text, use `title`.
 */
export const ScreenReaderLabel = {
  args: {
    label: 'View from the lander'
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};
