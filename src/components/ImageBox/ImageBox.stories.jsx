import exampleImage from '../../../docs/example-image.jpg';
import ImageBox from './ImageBox';

const meta = {
  title: 'Components/ImageBox',
  component: ImageBox,
  args: {
    src: exampleImage,
    alt: 'Field technician with a red beard, wearing navy overalls',
  },
  argTypes: {
    src: {
      description: 'URL of the image',
      control: 'text',
    },
    alt: {
      description: 'Describes the image to screen readers. Use an empty string if it\'s only decorative',
      control: 'text',
    },
    caption: {
      description: 'Text shown under the image, no wider than it',
      control: 'text',
    },
    width: {
      description: 'Width of the box including its border, in pixels or as a CSS length',
      control: 'number',
      table: { defaultValue: { summary: '120' } },
    },
    height: {
      description: 'Height of the box including its border, in pixels or as a CSS length. Doesn\'t count the caption, unless it\'s a percentage',
      control: 'number',
      table: { defaultValue: { summary: '150' } },
    },
    grayscale: {
      description: 'Shows the image in grayscale. Turn off to keep its own colors',
      control: 'boolean',
    },
    scanlines: {
      description: 'Adds fine dark lines across the image',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a brightness flicker to the image',
      control: 'boolean',
    },
    sweep: {
      description: 'Adds a faint band of light that rolls down the image. Gray when `grayscale` is on, or the theme color when it\'s off',
      control: 'boolean',
    },
    id: {
      description: 'Id of the box, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Default = {};

export const WithCaption = {
  args: {
    caption: 'Field technician'
  }
};

export const FullColor = {
  args: {
    grayscale: false
  }
};

export const NoEffects = {
  args: {
    scanlines: false,
    flicker: false,
    sweep: false
  }
};

/** The image is cropped, not stretched, to fill the box. */
export const CustomSize = {
  args: {
    width: 240,
    height: 160
  }
};
