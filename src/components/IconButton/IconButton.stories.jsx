import IconButton from './IconButton';
import { CloseIcon } from '../../icons';

export default {
  title: 'Components/IconButton',
  component: IconButton,
  args: { label: 'Close', children: <CloseIcon /> },
  argTypes: {
    label: {
      description: 'Describes the button to screen readers. Not shown on screen',
      control: 'text',
    },
    variant: {
      description: 'Visual style of the button',
      control: 'select',
      options: ['square', 'round', 'bracket'],
    },
    blur: {
      description: 'Adds a soft glow to the icon and border',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a subtle brightness flicker',
      control: 'boolean',
    },
  },
};

export const Square = {
  args: {
    variant: 'square'
  }
};

export const Round = {
  args: {
    variant: 'round'
  }
};

export const Bracket = {
  args: {
    variant: 'bracket'
  }
};
