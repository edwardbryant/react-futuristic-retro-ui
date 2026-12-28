import SpecList from '../SpecList/SpecList';
import List from './List';

const meta = {
  title: 'Components/List',
  component: List,
  args: {
    title: 'Cargo',
    items: ['Refined ore', 'Medical supplies', 'Freeze-dried coffee', 'Spare parts'],
  },
  argTypes: {
    items: {
      description: 'The items, in order',
      control: 'object',
    },
    title: {
      description: 'Heading shown above the list, which also names it for screen readers',
      control: 'text',
    },
    headingLevel: {
      description: 'Level of the title\'s heading, to fit the page\'s outline. Doesn\'t change its size',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    bullets: {
      description: 'Shows a square before each item',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the title and bullets',
      control: 'boolean',
    },
    id: {
      description: 'Id of the list, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = {};

export const WithoutBullets = {
  args: {
    bullets: false
  }
};

export const WithoutTitle = {
  args: {
    title: undefined
  }
};

export const WithoutBlur = {
  args: {
    blur: false
  }
};

/** Long items wrap onto more lines, clear of the bullet. */
export const LongText = {
  args: {
    items: [
      'Check the seals on every airlock before leaving the docking bay',
      'Report to the medical bay within 24 hours of waking from cryosleep',
      'Do not feed the cat',
    ]
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 300 }}>
        <Story />
      </div>
    ),
  ],
};

/** The title and items match SpecList's title and labels. */
export const WithSpecList = {
  parameters: {
    docs: {
      source: {
        code: `import { List, SpecList } from 'react-futuristic-retro-ui';

<SpecList
  title="Vessel"
  items={[
    { label: 'Designation', value: 'Mammoth' },
    { label: 'Status', value: 'In transit' },
  ]}
/>
<List title="Cargo" items={['Refined ore', 'Medical supplies']} />`,
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 24 }}>
      <SpecList
        title="Vessel"
        items={[
          { label: 'Designation', value: 'Mammoth' },
          { label: 'Status', value: 'In transit' },
        ]}
      />
      <List {...args} />
    </div>
  ),
};
