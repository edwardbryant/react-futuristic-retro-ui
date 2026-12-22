import Badge from './Badge';

export default {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Online' },
  argTypes: {
    tone: {
      description: 'Colour scheme of the badge',
      control: 'select',
      options: ['info', 'success', 'warning'],
    },
  },
};

export const Info = { args: { tone: 'info' } };

export const Success = { args: { tone: 'success' } };

export const Warning = { args: { tone: 'warning', children: 'Low power' } };
