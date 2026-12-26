import { CloseIcon } from '../../icons';
import IconButton from '../IconButton/IconButton';
import Panel from './Panel';

const meta = {
  title: 'Layout/Panel',
  component: Panel,
  args: {
    title: 'Life support',
    children: <p>Oxygen at 98%. All decks pressurized.</p>,
  },
  argTypes: {
    children: {
      description: 'The panel\'s content',
      control: false,
    },
    title: {
      description: 'Heading shown at the top, which also names the panel for screen readers',
      control: 'text',
    },
    headingLevel: {
      description: 'Level of the title\'s heading, to fit the page\'s outline. Doesn\'t change its size',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    actions: {
      description: 'Controls shown at the end of the header, such as an IconButton',
      control: false,
    },
    variant: {
      description: 'Visual style of the panel',
      control: 'select',
      options: ['default', 'accent', 'bracket'],
    },
    blur: {
      description: 'Adds a soft glow to the border and title',
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 960 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

const closeButton = (
  <IconButton label="Close">
    <CloseIcon />
  </IconButton>
);

export const Default = {};

export const Accent = {
  args: {
    variant: 'accent'
  }
};

export const Bracket = {
  args: {
    variant: 'bracket'
  }
};

export const WithActions = {
  args: {
    actions: closeButton
  }
};

export const WithoutTitle = {
  args: {
    title: undefined
  }
};

/* Columns in AllVariations. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'Actions', props: { actions: closeButton } },
  { label: 'No title', props: { title: undefined } },
];

/* Rows come from the variant options in argTypes, so new ones appear automatically. */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: ({ children }) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${states.length}, 1fr)`,
        alignItems: 'start',
        gap: 24,
      }}
    >
      {meta.argTypes.variant.options.flatMap((variant) =>
        states.map(({ label, props }) => (
          <Panel key={`${variant}-${label}`} variant={variant} title={`${variant} / ${label}`} {...props}>
            {children}
          </Panel>
        ))
      )}
    </div>
  ),
};
