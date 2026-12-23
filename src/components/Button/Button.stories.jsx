import { fn } from 'storybook/test';
import Button from './Button';

export default {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Launch', onClick: fn() },
  argTypes: {
    variant: {
      description: 'Visual style of the button',
      control: 'select',
      options: ['default', 'accent', 'ghost'],
    },
    size: {
      description: 'Size of the button',
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    blur: {
      description: 'Adds a soft glow to the text and border',
      control: 'boolean',
    },
    disabled: { control: 'boolean' },
  },
};

export const Default = {};

export const DefaultNoBlur = {
  args: {
    blur: false
  }
};

export const Accent = {
  args: {
    variant: 'accent'
  }
};

export const AccentNoBlur = {
  args: {
    variant: 'accent',
    blur: false
  }
};

export const Ghost = {
  args: {
    variant: 'ghost'
  }
};

export const GhostNoBlur = {
  args: {
    variant: 'ghost',
    blur: false
  }
};

export const Small = {
  args: {
    size: 'small'
  }
};

export const Medium = {
  args: {
    size: 'medium'
  }
};

export const Large = {
  args: {
    size: 'large'
  }
};

export const Disabled = {
  args: {
    disabled: true
  }
};
