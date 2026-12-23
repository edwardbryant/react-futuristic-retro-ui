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
      options: ['default', 'secondary'],
    },
    size: {
      description: 'Size of the button',
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: { control: 'boolean' },
  },
};

export const Default = {
  args: {
    variant: 'default'
  }
};

export const Secondary = {
  args: {
    variant: 'secondary'
  }
};

export const Small = {
  args: {
    size: 'small'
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
