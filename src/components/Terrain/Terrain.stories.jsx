import { expect, waitFor } from 'storybook/test';
import Terrain from './Terrain';

const meta = {
  title: 'Components/Terrain',
  component: Terrain,
  argTypes: {
    speed: {
      description: 'How fast it flies. 2 is twice as fast, and 0 holds still',
      control: { type: 'range', min: 0, max: 5, step: 0.25 },
    },
    hills: {
      description: 'Height of the hills, from 0 (flat) to 1',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    label: {
      description: 'Describes the terrain to screen readers, which otherwise skip it',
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

/** Add a `label` if the terrain means something, rather than being decoration. */
export const Label = {
  args: {
    label: 'View from the lander'
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};
