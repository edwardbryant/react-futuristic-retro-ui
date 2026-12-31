import { CloseIcon } from '../../icons';
import Button from '../Button/Button';
import IconButton from '../IconButton/IconButton';
import Panel from './Panel';

const meta = {
  title: 'Components/Panel',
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
    footer: {
      description: 'Shown at the bottom of the panel. Text is small and muted, and components keep their own style',
      control: 'text',
    },
    variant: {
      description: 'Visual style of the panel',
      control: 'select',
      options: ['default', 'accent', 'bracket'],
    },
    background: {
      description: 'Pattern drawn behind the panel\'s body, but not its header or footer',
      control: 'select',
      options: [undefined, 'grid', 'dots', 'stars', '3d-grid'],
    },
    backgroundShade: {
      description: 'Which of the theme\'s colors to draw the background in, from 100 (brightest) to 600 (darkest)',
      control: 'select',
      options: [100, 200, 300, 400, 500, 600],
      table: { defaultValue: { summary: '500' } },
    },
    blur: {
      description: 'Adds a soft glow to the border and title',
      control: 'boolean',
    },
    id: {
      description: 'Id of the panel, for targeting it in tests, styles or scripts',
      control: 'text',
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
  <IconButton accessibleLabel="Close">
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

export const WithFooter = {
  args: {
    footer: 'Last checked 2 minutes ago'
  }
};

export const WithFooterComponents = {
  args: {
    footer: (
      <>
        <Button size="small">Run check</Button>
        <Button size="small" variant="bracket">View log</Button>
      </>
    )
  }
};

/** The pattern is only behind the body, not the header or footer. */
export const WithBackground = {
  args: {
    background: 'grid',
    footer: 'Last checked 2 minutes ago'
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
  { label: 'Footer', props: { footer: 'Last checked 2 minutes ago' } },
  { label: 'Background', props: { background: 'dots', footer: 'Last checked 2 minutes ago' } },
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
