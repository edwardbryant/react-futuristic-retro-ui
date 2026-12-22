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
      options: ['primary', 'secondary'],
    },
    size: {
      description: 'Size of the button',
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: { control: 'boolean' },
  },
};

export const Primary = {
  args: {
    variant: 'primary'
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
