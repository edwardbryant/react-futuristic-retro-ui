import CrtFrame from './CrtFrame';
import { Button } from '../Button';

const meta = {
  title: 'Components/CrtFrame',
  component: CrtFrame,
  // The frame fills the whole window
  parameters: { layout: 'fullscreen' },
  args: {
    variant: 'metal',
    frameWidth: 30,
    scanlines: true,
    flicker: true,
    sweep: false,
    vignette: true,
    glare: true,
    blur: true,
    children: (
      <>
        <h1>System online</h1>
        <p>All stations reporting. Awaiting input.</p>
        <Button>Continue</Button>
      </>
    ),
  },
  argTypes: {
    children: {
      description: "The page's content, shown on the screen",
      control: false,
    },
    variant: {
      description: 'What the frame is made of: scratched metal, yellowed white plastic or textured black plastic',
      control: 'select',
      options: ['metal', 'white', 'black'],
    },
    frameWidth: {
      description: 'Width of the frame in pixels. It gets narrower on small windows. 0 leaves only the corners',
      control: { type: 'range', min: 0, max: 120, step: 1 },
    },
    scanlines: {
      description: 'Adds fine dark lines across the screen',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a brightness flicker to the whole screen',
      control: 'boolean',
    },
    sweep: {
      description: 'Adds a faint band of light that rolls down the screen',
      control: 'boolean',
    },
    vignette: {
      description: 'Darkens the screen toward its edges, like a curved tube',
      control: 'boolean',
    },
    glare: {
      description: 'Adds a faint reflection on the glass',
      control: 'boolean',
    },
    blur: {
      description: "Adds a soft glow to the screen's text and edge",
      control: 'boolean',
    },
  },
};

export default meta;

export const Default = {};

export const White = {
  args: {
    variant: 'white',
  },
};

export const Black = {
  args: {
    variant: 'black',
  },
};

export const AllEffects = {
  args: {
    sweep: true,
  },
};

export const NoEffects = {
  args: {
    scanlines: false,
    flicker: false,
    vignette: false,
    glare: false,
    blur: false,
  },
};

/* The frame shows only in the corners, outside the curve of the screen */
export const NoFrame = {
  args: {
    frameWidth: 0,
  },
};

/* The content scrolls, while the border and effects stay in place */
export const LongContent = {
  args: {
    children: Array.from({ length: 40 }, (_, index) => (
      <p key={index}>Log entry {index + 1}: no anomalies detected.</p>
    )),
  },
};
