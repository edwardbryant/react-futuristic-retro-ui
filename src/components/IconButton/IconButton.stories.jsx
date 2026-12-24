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
    size: {
      description: 'Inline scales with the text around it, to sit within a line of text',
      control: 'select',
      options: ['normal', 'inline'],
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

/* Each line has a different text size, to show that the button scales with it */
export const Inline = {
  args: {
    size: 'inline'
  },
  render: (args) => (
    <div style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' }}>
      {['1rem', '1.5rem', '2rem'].map((fontSize) => (
        <p key={fontSize} style={{ fontSize }}>
          Square <IconButton {...args} variant="square" />, round{' '}
          <IconButton {...args} variant="round" /> and bracket{' '}
          <IconButton {...args} variant="bracket" /> in a line of text.
        </p>
      ))}
    </div>
  ),
};
