import Card from './Card';

export default {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'System Status',
    children: 'All reactors nominal. Hyperdrive calibrated.',
  },
  argTypes: {
    title: {
      description: 'Optional heading shown at the top of the card',
      control: 'text',
    },
  },
};

export const Default = {};

export const WithoutTitle = {
  args: {
    title: undefined
  }
};
